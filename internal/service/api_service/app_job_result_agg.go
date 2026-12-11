package api_service

import (
	"natsjob/internal/database"
	"natsjob/internal/model"
	"natsjob/internal/pojo"
	"natsjob/internal/service/valid"
	"natsjob/pkg/datetime"
	"natsjob/pkg/strutil"
	"natsjob/pkg/web/page"
	"natsjob/pkg/web/resp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

// AppJobResultAggList 任务结果聚合：只按命名空间全局检索，不限定任务，也不加状态/说明/监控等过滤条件，
// 便于直接看到该命名空间下所有任务结果（含失败），无需逐个任务点进去查。
func AppJobResultAggList(c *gin.Context) {
	queryDto := pojo.AppJobResultAggQuery{
		Pagination: page.Pagination{
			Current: 1,
			Size:    20,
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

	namespaceId, err := strutil.ToInt64(queryDto.NamespaceId)
	if err != nil {
		resp.Error(c, "namespaceId 不合法")
		return
	}

	q := database.GetQuery()
	query := q.NjAppJobResult.WithContext(c).
		Where(q.NjAppJobResult.NamespaceId.Eq(namespaceId))

	//日期范围按任务开始时间过滤，开始/结束均含年月日时分秒（前端传 YYYY-MM-DD HH:mm:ss）
	if startAt := datetime.ParseDateTimeOrNil(queryDto.StartDate); startAt != nil {
		query = query.Where(q.NjAppJobResult.StartAt.Gte(*startAt))
	}
	if endAt := datetime.ParseDateTimeOrNil(queryDto.EndDate); endAt != nil {
		query = query.Where(q.NjAppJobResult.StartAt.Lte(*endAt))
	}

	if queryDto.Status != "" {
		query = query.Where(q.NjAppJobResult.Status.Eq(queryDto.Status))
	}
	if queryDto.AppName != "" {
		query = query.Where(q.NjAppJobResult.AppName.Like("%" + queryDto.AppName + "%"))
	}
	if queryDto.JobName != "" {
		query = query.Where(q.NjAppJobResult.JobName.Like("%" + queryDto.JobName + "%"))
	}
	if queryDto.JobId != "" {
		//任务编号按数字精确匹配，非数字时忽略该条件
		if jobId, jobIdErr := strutil.ToInt64(queryDto.JobId); jobIdErr == nil {
			query = query.Where(q.NjAppJobResult.JobId.Eq(jobId))
		}
	}
	if queryDto.Reason != "" {
		query = query.Where(q.NjAppJobResult.Reason.Like("%" + queryDto.Reason + "%"))
	}
	if queryDto.MonitorStatus != "" {
		query = query.Where(q.NjAppJobResult.MonitorStatus.Eq(queryDto.MonitorStatus))
	}
	if queryDto.MonitorPayload != "" {
		query = query.Where(q.NjAppJobResult.MonitorPayload.Like("%" + queryDto.MonitorPayload + "%"))
	}

	result, count, err := query.Order(q.NjAppJobResult.ID.Desc()).
		FindByPage(queryDto.GetOffset(), queryDto.GetSize())
	if err != nil {
		resp.Error(c, err.Error())
		return
	}

	resultVo := make([]pojo.AppJobResultVo, 0, len(result))
	for _, v := range result {
		resultVo = append(resultVo, toAppJobResultVo(v))
	}

	resp.OK(c, page.PageResult{
		List:    resultVo,
		Total:   count,
		Current: queryDto.GetCurrent(),
		Size:    queryDto.GetSize(),
	})
}

// AppJobSubResultAggList 任务结果子数据聚合：同样只按命名空间全局检索，跨任务汇总子任务结果。
func AppJobSubResultAggList(c *gin.Context) {
	queryDto := pojo.AppJobSubResultAggQuery{
		Pagination: page.Pagination{
			Current: 1,
			Size:    20,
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

	namespaceId, err := strutil.ToInt64(queryDto.NamespaceId)
	if err != nil {
		resp.Error(c, "namespaceId 不合法")
		return
	}

	q := database.GetQuery()
	query := q.NjAppJobSubResult.WithContext(c).
		Where(q.NjAppJobSubResult.NamespaceId.Eq(namespaceId))

	//日期范围按子任务开始时间过滤，开始/结束均含年月日时分秒
	if startAt := datetime.ParseDateTimeOrNil(queryDto.StartDate); startAt != nil {
		query = query.Where(q.NjAppJobSubResult.StartAt.Gte(*startAt))
	}
	if endAt := datetime.ParseDateTimeOrNil(queryDto.EndDate); endAt != nil {
		query = query.Where(q.NjAppJobSubResult.StartAt.Lte(*endAt))
	}

	if queryDto.Status != "" {
		//子任务状态允许业务自定义, 用模糊匹配
		query = query.Where(q.NjAppJobSubResult.Status.Like("%" + queryDto.Status + "%"))
	}
	if queryDto.AppName != "" {
		query = query.Where(q.NjAppJobSubResult.AppName.Like("%" + queryDto.AppName + "%"))
	}
	if queryDto.JobName != "" {
		query = query.Where(q.NjAppJobSubResult.JobName.Like("%" + queryDto.JobName + "%"))
	}
	if queryDto.JobId != "" {
		//任务编号按数字精确匹配，非数字时忽略该条件
		if jobId, jobIdErr := strutil.ToInt64(queryDto.JobId); jobIdErr == nil {
			query = query.Where(q.NjAppJobSubResult.JobId.Eq(jobId))
		}
	}
	if queryDto.ClientId != "" {
		query = query.Where(q.NjAppJobSubResult.ClientID.Like("%" + queryDto.ClientId + "%"))
	}
	if queryDto.SceneName != "" {
		query = query.Where(q.NjAppJobSubResult.SceneName.Like("%" + queryDto.SceneName + "%"))
	}
	if queryDto.Reason != "" {
		query = query.Where(q.NjAppJobSubResult.Reason.Like("%" + queryDto.Reason + "%"))
	}
	if queryDto.MonitorStatus != "" {
		query = query.Where(q.NjAppJobSubResult.MonitorStatus.Eq(queryDto.MonitorStatus))
	}
	if queryDto.MonitorPayload != "" {
		query = query.Where(q.NjAppJobSubResult.MonitorPayload.Like("%" + queryDto.MonitorPayload + "%"))
	}

	result, count, err := query.Order(q.NjAppJobSubResult.ID.Desc()).
		FindByPage(queryDto.GetOffset(), queryDto.GetSize())
	if err != nil {
		resp.Error(c, err.Error())
		return
	}

	resultVo := make([]pojo.AppJobSubResultVo, 0, len(result))
	for _, v := range result {
		resultVo = append(resultVo, toAppJobSubResultVo(v))
	}

	resp.OK(c, page.PageResult{
		List:    resultVo,
		Total:   count,
		Current: queryDto.GetCurrent(),
		Size:    queryDto.GetSize(),
	})
}

// toAppJobResultVo 任务结果 model 转 VO，与 AppJobResultList 保持同一套字段口径
// 注意：FindByPage 返回的是 []*model.NjAppJobResult，形参必须是指针
func toAppJobResultVo(v *model.NjAppJobResult) pojo.AppJobResultVo {
	return pojo.AppJobResultVo{
		ID:             strutil.ToStr(v.ID),
		NamespaceId:    strutil.ToStr(v.NamespaceId),
		Namespace:      v.Namespace,
		AppID:          strutil.ToStr(v.AppID),
		AppName:        v.AppName,
		JobId:          strutil.ToStr(v.JobId),
		JobName:        v.JobName,
		Category:       v.Category,
		Model:          v.Model,
		Status:         v.Status,
		Reason:         v.Reason,
		ClientID:       v.ClientID,
		MonitorStatus:  v.MonitorStatus,
		MonitorPayload: v.MonitorPayload,
		TimeSpan:       strutil.ToStr(v.TimeSpan),
		StartAt:        datetime.DateTimeMsNil(v.StartAt),
		EndAt:          datetime.DateTimeMsNil(v.EndAt),
		ExpiredAt:      datetime.DateTimeMsNil(v.ExpiredAt),
		CreatedAt:      datetime.DateTime(v.CreatedAt),
		UpdatedAt:      datetime.DateTime(v.UpdatedAt),
	}
}

// toAppJobSubResultVo 子任务结果 model 转 VO
// 注意：FindByPage 返回的是 []*model.NjAppJobSubResult，形参必须是指针
func toAppJobSubResultVo(v *model.NjAppJobSubResult) pojo.AppJobSubResultVo {
	return pojo.AppJobSubResultVo{
		ID:             strutil.ToStr(v.ID),
		ParentID:       strutil.ToStr(v.ParentID),
		ClientID:       v.ClientID,
		SceneID:        v.SceneID,
		SceneName:      v.SceneName,
		NamespaceId:    strutil.ToStr(v.NamespaceId),
		Namespace:      v.Namespace,
		AppID:          strutil.ToStr(v.AppID),
		AppName:        v.AppName,
		JobId:          strutil.ToStr(v.JobId),
		JobName:        v.JobName,
		Category:       v.Category,
		Model:          v.Model,
		Status:         v.Status,
		Reason:         v.Reason,
		MonitorStatus:  v.MonitorStatus,
		MonitorPayload: v.MonitorPayload,
		TimeSpan:       strutil.ToStr(v.TimeSpan),
		StartAt:        datetime.DateTimeMsNil(v.StartAt),
		EndAt:          datetime.DateTimeMsNil(v.EndAt),
		CreatedAt:      datetime.DateTime(v.CreatedAt),
		UpdatedAt:      datetime.DateTime(v.UpdatedAt),
	}
}
