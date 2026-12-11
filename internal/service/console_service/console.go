package console_service

import (
	"natsjob/internal/core/boot"
	"natsjob/internal/database"
	"natsjob/internal/pojo"
	"natsjob/internal/service/valid"
	"natsjob/pkg/web/page"
	"natsjob/pkg/web/resp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func IsMaster(c *gin.Context) {
	resp.OK(c, boot.GetIsMaster())
}

func CurrentServerReg(c *gin.Context) {
	reg := boot.AppServerRegMap.GetCurrentServerReg()
	reg.NatsConnect = boot.IsConnected()
	resp.OK(c, reg)
}

func ClientRegNs(c *gin.Context) {
	queryDto := pojo.ConsoleClientRegNsDto{}
	if err := c.ShouldBind(&queryDto); err != nil {
		if validationErrors, ok := err.(validator.ValidationErrors); ok {
			errorMsg := valid.ValidationError(validationErrors, queryDto)
			resp.Error(c, errorMsg)
			return
		}
		resp.Error(c, err.Error())
		return
	}
	resp.OK(c, boot.AppClientRegMap.GetNsClientReg(queryDto.Namespace))
}

func ClientRegApp(c *gin.Context) {
	queryDto := pojo.ConsoleClientRegAppDto{}
	if err := c.ShouldBind(&queryDto); err != nil {
		if validationErrors, ok := err.(validator.ValidationErrors); ok {
			errorMsg := valid.ValidationError(validationErrors, queryDto)
			resp.Error(c, errorMsg)
			return
		}
		resp.Error(c, err.Error())
		return
	}
	resp.OK(c, boot.AppClientRegMap.GetNsClientRegApp(queryDto.Namespace, queryDto.AppName))
}

// ClientRegAppPage 客户端注册按服务聚合的概览分页
// 老接口 ClientRegNs(含全量明细) 与 ClientRegApp(单服务明细) 保持不变
func ClientRegAppPage(c *gin.Context) {
	queryDto := pojo.ConsoleClientRegAppPageDto{
		Pagination: page.Pagination{
			Current: 1,
			Size:    10,
		},
	}
	if err := c.ShouldBind(&queryDto); err != nil {
		if validationErrors, ok := err.(validator.ValidationErrors); ok {
			errorMsg := valid.ValidationError(validationErrors, queryDto)
			resp.Error(c, errorMsg)
			return
		}
		resp.Error(c, err.Error())
		return
	}

	result := boot.AppClientRegMap.GetClientRegAppPage(
		queryDto.Namespace,
		queryDto.Keyword,
		queryDto.GetOffset(),
		queryDto.GetSize(),
	)
	result.Current = queryDto.GetCurrent() + 1
	result.Size = queryDto.GetSize()
	resp.OK(c, result)
}

func ServerReg(c *gin.Context) {
	resp.OK(c, boot.AppServerRegMap.GetServerReg())
}

// ClientRegStat 客户端注册统计: 总服务数(数据库口径) / 在线服务数 / 注册客户端数
// 首页只展示数值, 列表去客户端注册页看
func ClientRegStat(c *gin.Context) {
	queryDto := pojo.ConsoleClientRegNsDto{}
	if err := c.ShouldBind(&queryDto); err != nil {
		if validationErrors, ok := err.(validator.ValidationErrors); ok {
			errorMsg := valid.ValidationError(validationErrors, queryDto)
			resp.Error(c, errorMsg)
			return
		}
		resp.Error(c, err.Error())
		return
	}

	stat := boot.AppClientRegMap.GetClientRegStat(queryDto.Namespace)
	// 总服务数以数据库为准(服务删除后注册表可能仍有残留), 查不到时保留注册表口径
	if appTotal, ok := countNamespaceApp(c, queryDto.Namespace); ok {
		stat.AppTotal = appTotal
	}
	resp.OK(c, stat)
}

// countNamespaceApp 统计命名空间下的服务数(未删除)
func countNamespaceApp(c *gin.Context, namespace string) (int, bool) {
	if database.DB == nil {
		return 0, false
	}
	q := database.GetQuery()
	ns, err := q.NjNamespace.WithContext(c).
		Where(q.NjNamespace.Name.Eq(namespace)).
		Where(q.NjNamespace.Deleted.Eq(0)).
		First()
	if err != nil || ns == nil {
		return 0, false
	}
	count, err := q.NjApp.WithContext(c).
		Where(q.NjApp.NamespaceId.Eq(ns.ID)).
		Where(q.NjApp.Deleted.Eq(0)).
		Count()
	if err != nil {
		return 0, false
	}
	return int(count), true
}
