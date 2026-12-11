package boot

import (
	"regexp"

	"natsjob/internal/core/register/client_reg"
	"natsjob/internal/core/register/server_reg"
	"natsjob/logger"
	"natsjob/pkg/json"
	"natsjob/pkg/strutil"

	"github.com/nats-io/nats.go"
	"go.uber.org/zap"
)

// natsUrlFieldRe 匹配注册信息 JSON 中的 natsUrl 字段值
var natsUrlFieldRe = regexp.MustCompile(`("natsUrl"\s*:\s*")([^"]*)(")`)

// maskNatsUrl 日志脱敏: 注册信息里的 natsUrl 可能带账号密码, 只保留 ip:端口
func maskNatsUrl(value string) string {
	return natsUrlFieldRe.ReplaceAllStringFunc(value, func(m string) string {
		sub := natsUrlFieldRe.FindStringSubmatch(m)
		return sub[1] + strutil.NatsAddr(sub[2]) + sub[3]
	})
}

func watchClientReg(entry nats.KeyValueEntry) {
	checkKVKeyValue()

	clientRegKey := entry.Key()
	revision := entry.Revision()

	clientReg := client_reg.ClientReg{}
	err := json.Unmarshal(entry.Value(), &clientReg)
	if err != nil {
		logger.Error("unmarshal clientReg fail",
			zap.String("clientRegKey", clientRegKey),
			zap.Uint64("revision", revision),
			zap.String("value", maskNatsUrl(string(entry.Value()))),
			zap.Error(err),
		)
		return
	}

	//如果appName不存在,则忽略
	//if !AppJobMap.HasApp(clientReg.Namespace, clientReg.AppName) {
	//	logger.Error("appName not exist",
	//		zap.String("clientRegKey", clientRegKey),
	//		zap.Uint64("revision", revision),
	//		zap.String("value", string(entry.Value())),
	//	)
	//	return
	//}

	clientReg.UpdateTime = entry.Created()
	if clientReg.Weight < 0 {
		clientReg.Weight = 0
	}
	AppClientRegMap.SetAppClient(&clientReg)
	logger.Info("clientReg kv update",
		zap.String("clientRegKey", clientRegKey),
		zap.Uint64("revision", revision),
		zap.String("value", maskNatsUrl(string(entry.Value()))),
		zap.Time("Created", entry.Created()),
	)
}

func watchServerReg(entry nats.KeyValueEntry) {
	checkKVKeyValue()

	serverRegKey := entry.Key()
	revision := entry.Revision()

	serverReg := server_reg.ServerReg{}
	err := json.Unmarshal(entry.Value(), &serverReg)
	if err != nil {
		logger.Error("unmarshal serverReg fail",
			zap.String("serverRegKey", serverRegKey),
			zap.Uint64("revision", revision),
			zap.String("value", string(entry.Value())),
			zap.Error(err),
		)
		return
	}

	AppServerRegMap.SetServerReg(&serverReg)
	//logger.Info("serverReg kv update",
	//	zap.String("serverRegKey", serverRegKey),
	//	zap.Uint64("revision", revision),
	//	zap.String("value", string(entry.Value())),
	//	zap.Time("Created", entry.Created()),
	//)
}
