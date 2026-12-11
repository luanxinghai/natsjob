package pojo

import "natsjob/pkg/web/page"

type ConsoleClientRegNsDto struct {
	Namespace string `json:"namespace" binding:"required"`
}

type ConsoleClientRegAppDto struct {
	AppName   string `json:"appName" binding:"required"`
	Namespace string `json:"namespace" binding:"required"`
}

// ConsoleClientRegAppPageDto 客户端注册按服务聚合的概览分页查询入参
// keyword 为空表示不过滤, 否则按服务名或客户端 ip 模糊匹配
type ConsoleClientRegAppPageDto struct {
	page.Pagination
	Namespace string `json:"namespace" binding:"required"`
	Keyword   string `json:"keyword" binding:"omitempty,max=64"`
}
