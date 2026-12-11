package natsclient

import (
	"sync"
	"time"

	"natsjob/config"
	"natsjob/internal/core/enums"
	"natsjob/logger"
	"natsjob/pkg/strutil"

	"github.com/nats-io/nats.go"
	"go.uber.org/zap"
)

var nc *nats.Conn
var err error

// 最近一次 NATS 连接/通信失败, 供控制台「连接异常」提示使用
var (
	lastErrMu  sync.RWMutex
	lastErrMsg string
	lastErrAt  time.Time
)

func Connect(natsClient *enums.NatsClient) {
	// 设置连接选项
	opts := []nats.Option{
		nats.Name("natsjob"), // 客户端名称
		// 自动重连：启用
		nats.ReconnectWait(2 * time.Second), // 每次重连等待时间
		// 最大重连次数：-1 表示无限重试
		nats.MaxReconnects(-1),
		// 连接超时
		nats.Timeout(5 * time.Second),
		// Ping 间隔：客户端定期发送 PING 以检测连接是否存活
		nats.PingInterval(20 * time.Second),
		// 重连线程最大延迟
		nats.ReconnectBufSize(1024 * 1024), // 缓冲区大小，用于重连期间暂存消息
		// 添加事件回调函数
		nats.DiscoveredServersHandler(func(nc *nats.Conn) {
			logger.Info("Discovered new servers", zap.Strings("servers", nc.Servers()))
		}),
		nats.ReconnectHandler(func(nc *nats.Conn) {
			logger.Info("Reconnected to NATS server success", zap.String("url", nc.ConnectedUrl()))
			ClearLastError()
			ConnectOK(natsClient)
		}),
		nats.DisconnectErrHandler(func(nc *nats.Conn, err error) {
			logger.Error("Disconnected from NATS server", zap.Error(err))
			SetLastError(err)
		}),
		nats.ClosedHandler(func(nc *nats.Conn) {
			Disconnect(natsClient)
			logger.Info("NATS connection closed")
		}),
		nats.ConnectHandler(func(nc *nats.Conn) {
			logger.Info("Connected to NATS server success", zap.String("url", nc.ConnectedUrl()))
			ClearLastError()
			ConnectOK(natsClient)
		}),
		nats.ErrorHandler(func(nc *nats.Conn, sub *nats.Subscription, err error) {
			Disconnect(natsClient)
			logger.Error("NATS error", zap.Error(err))
			SetLastError(err)
		}),
		nats.ReconnectErrHandler(func(nc *nats.Conn, err error) {
			Disconnect(natsClient)
			logger.Error("Failed to connect to NATS server, retrying in 2 seconds...",
				zap.String("url", config.EnvParam.NatsUrl),
				zap.Error(err),
			)
			SetLastError(err)
		}),
		nats.RetryOnFailedConnect(true),
	}

	nc, err = nats.Connect(config.EnvParam.NatsUrl, opts...)
	if err != nil {
		Disconnect(natsClient)
		logger.Error("Failed to initialize connection to NATS server, retrying in 2 seconds...",
			zap.String("url", config.EnvParam.NatsUrl),
			zap.Error(err),
		)
		SetLastError(err)
	}
	natsClient.Nc = nc
}

func ConnectOK(natsClient *enums.NatsClient) {
	// 初始化 JetStream 和 KeyValue
	initJs()
	initKV()

	//在创建启动处理
	natsClient.Connected.Store(true)
	natsClient.ConnectOK()
}

func Disconnect(natsClient *enums.NatsClient) {
	natsClient.Connected.Store(false)
	natsClient.Disconnect()
}

func KeyValue(bucket string) (nats.KeyValue, error) {
	js, _ := nc.JetStream()
	return js.KeyValue(bucket)
}

// IsConnected 当前是否已连上 NATS
func IsConnected() bool {
	return nc != nil && nc.IsConnected()
}

// ConnectedUrl 返回当前实际连上的 NATS 服务地址(集群模式下会指向具体某个节点), 未连上时返回空
func ConnectedUrl() string {
	if !IsConnected() {
		return ""
	}
	return nc.ConnectedUrl()
}

// Addr 返回当前所连 NATS 地址; 未连上时回退到配置地址, 让控制台始终能看到目标地址
func Addr() string {
	if u := ConnectedUrl(); u != "" {
		return u
	}
	return config.EnvParam.NatsUrl
}

// SetLastError 记录最近一次 NATS 连接/通信失败(地址 + 原因), 地址按 ip:端口脱敏
// 参数不命名为 err, 避免遮蔽包内的全局 err
func SetLastError(failure error) {
	addr := strutil.NatsAddr(config.EnvParam.NatsUrl)
	msg := "NATS 连接异常"
	if failure != nil && failure.Error() != "" {
		msg = failure.Error()
	}
	lastErrMu.Lock()
	if addr == "" {
		lastErrMsg = msg
	} else {
		lastErrMsg = addr + " · " + msg
	}
	lastErrAt = time.Now()
	lastErrMu.Unlock()
}

// ClearLastError 连接成功后清空最近的失败记录
func ClearLastError() {
	lastErrMu.Lock()
	lastErrMsg = ""
	lastErrAt = time.Time{}
	lastErrMu.Unlock()
}

// LastError 返回最近一次失败原因与发生时间
func LastError() (string, time.Time) {
	lastErrMu.RLock()
	defer lastErrMu.RUnlock()
	return lastErrMsg, lastErrAt
}
