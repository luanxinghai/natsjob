package client_reg

import (
	"natsjob/logger"
	"natsjob/pkg/datetime"
	"natsjob/pkg/strutil"
	"sort"
	"strings"
	"time"

	cmap "github.com/orcaman/concurrent-map/v2"
	"go.uber.org/zap"
)

type ClientReg struct {
	ID                 string    `json:"id"`
	Namespace          string    `json:"namespace"`
	AppName            string    `json:"appName"`
	Ip                 string    `json:"ip"`
	Comment            string    `json:"comment"`
	StartTime          time.Time `json:"startTime"`
	UpdateTime         time.Time `json:"updateTime"`
	Weight             int       `json:"weight"`
	MachineCPUUsage    string    `json:"machineCpuUsage"`
	MachineMemoryUsage string    `json:"machineMemoryUsage"`
	ProcessCPUUsage    string    `json:"processCpuUsage"`
	ProcessMemoryRSS   string    `json:"processMemoryRss"`
	//客户端所连 NATS 地址, 由客户端上报, 未上报时为空
	NatsUrl string `json:"natsUrl"`
}

type ClientRegVo struct {
	ID                 string `json:"id"`
	Namespace          string `json:"namespace"`
	AppName            string `json:"appName"`
	Ip                 string `json:"ip"`
	Comment            string `json:"comment"`
	StartTime          string `json:"startTime"`
	UpdateTime         string `json:"updateTime"`
	Weight             int    `json:"weight"`
	MachineCPUUsage    string `json:"machineCpuUsage"`
	MachineMemoryUsage string `json:"machineMemoryUsage"`
	ProcessCPUUsage    string `json:"processCpuUsage"`
	ProcessMemoryRSS   string `json:"processMemoryRss"`
	NatsUrl            string `json:"natsUrl"`
}
type ClientRegNsVo struct {
	Namespace  string         `json:"namespace"`
	AppName    string         `json:"appName"`
	ClientRegs []*ClientRegVo `json:"clientRegs"`
}

// ClientRegAppVo 按服务聚合的客户端注册概览, 不含客户端明细
// 供首页/列表页做轻量展示, 明细仍走 GetNsClientRegApp
type ClientRegAppVo struct {
	Namespace      string `json:"namespace"`
	AppName        string `json:"appName"`
	ClientRegCount int    `json:"clientRegCount"`
	ActiveCount    int    `json:"activeCount"`
	MaxWeight      int    `json:"maxWeight"`
	FirstIp        string `json:"firstIp"`
	StartTime      string `json:"startTime"`
	UpdateTime     string `json:"updateTime"`
}

// ClientRegAppPageVo 客户端注册概览分页结果
// AppTotal/ClientTotal 为该命名空间未过滤的服务数与注册总数, Total 为命中关键字后的服务数
type ClientRegAppPageVo struct {
	List        []*ClientRegAppVo `json:"list"`
	Total       int64             `json:"total"`
	Current     int               `json:"current"`
	Size        int               `json:"size"`
	AppTotal    int               `json:"appTotal"`
	ClientTotal int               `json:"clientTotal"`
}

// ClientRegStatVo 客户端注册统计(首页概览只展示数值)
// AppTotal 为服务总数(默认取注册表口径, 调用方可用数据库口径覆盖)
// OnlineAppTotal 为至少有一个可用客户端(weight>0)的服务数, ClientTotal 为注册客户端总数
type ClientRegStatVo struct {
	AppTotal       int `json:"appTotal"`
	OnlineAppTotal int `json:"onlineAppTotal"`
	ClientTotal    int `json:"clientTotal"`
}
type ClientRegManager struct {
	clientMap cmap.ConcurrentMap[string, cmap.ConcurrentMap[string, *ClientReg]]
}

func NewClientReg() *ClientRegManager {
	return &ClientRegManager{
		clientMap: cmap.New[cmap.ConcurrentMap[string, *ClientReg]](),
	}
}

func (c *ClientRegManager) SetAppClient(clientReg *ClientReg) {
	nsAppName := strutil.JoinByDot(clientReg.Namespace, clientReg.AppName)
	get, b := c.clientMap.Get(nsAppName)
	if !b {
		get = cmap.New[*ClientReg]()
		c.clientMap.SetIfAbsent(nsAppName, get)
	}

	reg, b2 := get.Get(clientReg.ID)
	if b2 {
		clientReg.StartTime = reg.StartTime
	} else {
		clientReg.StartTime = time.Now()
	}

	get.Set(clientReg.ID, clientReg)
}

func (c *ClientRegManager) RemoveAppClient(nsAppName string, clientID string) {
	if appMap, ok := c.clientMap.Get(nsAppName); ok {
		appMap.Remove(clientID)
	}

}

func (c *ClientRegManager) ClientRegCount(namespace string, appName string) int {
	nsAppName := strutil.JoinByDot(namespace, appName)
	return c.ClientRegCountPlus(nsAppName)
}

func (c *ClientRegManager) ClientRegCountPlus(nsAppName string) int {
	if appMap, ok := c.clientMap.Get(nsAppName); ok {
		return appMap.Count()
	}
	return 0
}

func (c *ClientRegManager) GetClientReg(namespace string, appName string) *cmap.ConcurrentMap[string, *ClientReg] {
	nsAppName := strutil.JoinByDot(namespace, appName)
	if appMap, ok := c.clientMap.Get(nsAppName); ok {
		//过滤 weight>0的注册客户端: weight=0 说明客户端负载过高,不在被调度
		var filteredMap = cmap.New[*ClientReg]()
		appMap.IterCb(func(clientID string, reg *ClientReg) {
			if reg.Weight > 0 {
				filteredMap.Set(clientID, reg)
			}
		})
		return &filteredMap
	}
	return nil
}

func (c *ClientRegManager) GetClientRegMaxWeight(namespace string, appName string) string {
	nsAppName := strutil.JoinByDot(namespace, appName)
	if appMap, ok := c.clientMap.Get(nsAppName); ok {
		maxWeight := -1
		maxWeightClientID := ""

		// 遍历客户端，找出权重最大的客户端 ID
		appMap.IterCb(func(clientID string, reg *ClientReg) {
			if reg.Weight > maxWeight {
				maxWeight = reg.Weight
				maxWeightClientID = clientID
			}
		})

		// 返回最大权重的客户端 ID，如果没有则返回空字符串
		return maxWeightClientID
	}
	return ""
}

func (c *ClientRegManager) ResetExpired() {
	appsToCheck := make(map[string][]string) // nsAppName -> []clientIDs to remove
	c.clientMap.IterCb(func(nsAppName string, get cmap.ConcurrentMap[string, *ClientReg]) {
		var expiredClients []string
		get.IterCb(func(clientID string, reg *ClientReg) {
			if reg.UpdateTime.Add(30 * time.Second).Before(time.Now()) {
				expiredClients = append(expiredClients, clientID)
			}
		})
		if len(expiredClients) > 0 {
			appsToCheck[nsAppName] = expiredClients
		}
	})
	// 在锁外处理删除操作
	for nsAppName, clientIDs := range appsToCheck {
		for _, clientID := range clientIDs {
			c.RemoveAppClient(nsAppName, clientID) // 复用已有的安全删除方法
			logger.Info("remove expired client reg",
				zap.String("nsAppName", nsAppName),
				zap.String("clientID", clientID))
		}

		// 如果客户端注册没了,也移除掉
		if c.ClientRegCountPlus(nsAppName) == 0 {
			c.clientMap.Remove(nsAppName)
		}
	}
}

// 获取指定命名空间下的所有客户端注册
func (c *ClientRegManager) GetNsClientReg(namespace string) []*ClientRegNsVo {
	if c.clientMap.Count() == 0 {
		return nil
	}

	clientRegInfos := make([]*ClientRegNsVo, 0)
	nsPrefix := strutil.JoinByDot(namespace)
	c.clientMap.IterCb(func(nsAppName string, get cmap.ConcurrentMap[string, *ClientReg]) {
		if strings.HasPrefix(nsAppName, nsPrefix) {
			clientRegs := make([]*ClientRegVo, 0)
			get.IterCb(func(clientID string, reg *ClientReg) {
				clientRegs = append(clientRegs, c.toVo(reg))
			})

			clientRegInfo := &ClientRegNsVo{
				Namespace:  namespace,
				AppName:    strings.TrimPrefix(nsAppName, nsPrefix+"."),
				ClientRegs: clientRegs,
			}
			clientRegInfos = append(clientRegInfos, clientRegInfo)
		}
	})

	return clientRegInfos
}

func (c *ClientRegManager) GetNsClientRegApp(namespace string, appName string) []*ClientRegVo {
	if c.clientMap.Count() == 0 {
		return nil
	}
	clientRegInfos := make([]*ClientRegVo, 0)
	nsAppName := strutil.JoinByDot(namespace, appName)
	if appMap, ok := c.clientMap.Get(nsAppName); ok {
		appMap.IterCb(func(clientID string, reg *ClientReg) {
			clientRegInfos = append(clientRegInfos, c.toVo(reg))
		})
	}
	return clientRegInfos
}

// GetClientRegAppPage 分页获取指定命名空间下按服务聚合的客户端注册概览
// keyword 为空表示不过滤, 否则对服务名或任一客户端 ip 做不区分大小写的包含匹配
// 返回的 List 不含客户端明细, 单页只序列化 size 条, 供首页轮询/列表页使用
// GetClientRegStat 统计指定命名空间下的服务数与注册客户端数(只做数值聚合, 首页概览用)
func (c *ClientRegManager) GetClientRegStat(namespace string) *ClientRegStatVo {
	stat := &ClientRegStatVo{}
	if c.clientMap.Count() == 0 {
		return stat
	}

	nsPrefix := strutil.JoinByDot(namespace) + "."
	c.clientMap.IterCb(func(nsAppName string, appMap cmap.ConcurrentMap[string, *ClientReg]) {
		if !strings.HasPrefix(nsAppName, nsPrefix) {
			return
		}

		online := false
		appMap.IterCb(func(clientID string, reg *ClientReg) {
			stat.ClientTotal++
			if reg.Weight > 0 {
				online = true
			}
		})

		stat.AppTotal++
		if online {
			stat.OnlineAppTotal++
		}
	})

	return stat
}

func (c *ClientRegManager) GetClientRegAppPage(namespace string, keyword string, offset int, size int) *ClientRegAppPageVo {
	if size <= 0 {
		size = 10
	}
	result := &ClientRegAppPageVo{
		List: make([]*ClientRegAppVo, 0),
		Size: size,
	}
	if c.clientMap.Count() == 0 {
		return result
	}

	// 命名空间前缀带尾点, 避免 ns1 误匹配 ns10
	nsPrefix := strutil.JoinByDot(namespace) + "."
	kw := strings.ToLower(strings.TrimSpace(keyword))
	matchedApps := make([]*ClientRegAppVo, 0)

	c.clientMap.IterCb(func(nsAppName string, appMap cmap.ConcurrentMap[string, *ClientReg]) {
		if !strings.HasPrefix(nsAppName, nsPrefix) {
			return
		}
		appName := strings.TrimPrefix(nsAppName, nsPrefix)

		vo := &ClientRegAppVo{
			Namespace: namespace,
			AppName:   appName,
		}
		hit := kw == "" || strings.Contains(strings.ToLower(appName), kw)

		var firstClientID string
		var lastUpdate, earliestStart time.Time
		appMap.IterCb(func(clientID string, reg *ClientReg) {
			vo.ClientRegCount++
			if reg.Weight > 0 {
				vo.ActiveCount++
			}
			if reg.Weight > vo.MaxWeight {
				vo.MaxWeight = reg.Weight
			}
			if reg.UpdateTime.After(lastUpdate) {
				lastUpdate = reg.UpdateTime
			}
			if earliestStart.IsZero() || reg.StartTime.Before(earliestStart) {
				earliestStart = reg.StartTime
			}
			// 取 clientID 最小的客户端作为代表, 保证多次轮询展示稳定
			if firstClientID == "" || clientID < firstClientID {
				firstClientID = clientID
				vo.FirstIp = reg.Ip
			}
			if !hit && strings.Contains(strings.ToLower(reg.Ip), kw) {
				hit = true
			}
		})

		if !earliestStart.IsZero() {
			vo.StartTime = datetime.DateTimeMs(earliestStart)
		}
		if !lastUpdate.IsZero() {
			vo.UpdateTime = datetime.DateTimeMs(lastUpdate)
		}

		result.AppTotal++
		result.ClientTotal += vo.ClientRegCount
		if hit {
			matchedApps = append(matchedApps, vo)
		}
	})

	// 服务名升序, 保证翻页结果稳定
	sort.Slice(matchedApps, func(i, j int) bool {
		return matchedApps[i].AppName < matchedApps[j].AppName
	})

	result.Total = int64(len(matchedApps))
	if offset < 0 {
		offset = 0
	}
	if offset < len(matchedApps) {
		end := offset + size
		if end > len(matchedApps) {
			end = len(matchedApps)
		}
		result.List = matchedApps[offset:end]
	}

	return result
}

func (c *ClientRegManager) toVo(reg *ClientReg) *ClientRegVo {
	return &ClientRegVo{
		ID:                 reg.ID,
		Namespace:          reg.Namespace,
		AppName:            reg.AppName,
		Ip:                 reg.Ip,
		Comment:            reg.Comment,
		StartTime:          datetime.DateTimeMs(reg.StartTime),
		UpdateTime:         datetime.DateTimeMs(reg.UpdateTime),
		Weight:             reg.Weight,
		MachineCPUUsage:    reg.MachineCPUUsage,
		MachineMemoryUsage: reg.MachineMemoryUsage,
		ProcessCPUUsage:    reg.ProcessCPUUsage,
		ProcessMemoryRSS:   reg.ProcessMemoryRSS,
		//只展示 ip:端口, 地址里若带账号密码不向前端暴露
		NatsUrl: strutil.NatsAddr(reg.NatsUrl),
	}
}
