package pojo

import (
	"natsjob/pkg/web/page"
)

type AppJobResultQuery struct {
	page.Pagination
	JobId          string `json:"jobId" binding:"required"`
	Status         string `json:"status"`
	Reason         string `json:"reason"`
	MonitorStatus  string `json:"monitorStatus"`
	MonitorPayload string `json:"monitorPayload"`
}

// AppJobResultAggQuery 任务结果聚合查询：按命名空间全局检索，命名空间必填，
// 其余为可选常用筛选（状态 / 服务 / 任务 / 说明 / 监控），不传就不限
type AppJobResultAggQuery struct {
	page.Pagination
	NamespaceId    string `json:"namespaceId" binding:"required"`
	StartDate      string `json:"startDate"`
	EndDate        string `json:"endDate"`
	Status         string `json:"status"`
	AppName        string `json:"appName"`
	JobName        string `json:"jobName"`
	JobId          string `json:"jobId"`
	Reason         string `json:"reason"`
	MonitorStatus  string `json:"monitorStatus"`
	MonitorPayload string `json:"monitorPayload"`
}

type AppJobResultCancelReq struct {
	ID string `json:"id" binding:"required"`
}

type AppJobResultStatVo struct {
	Create  int64 `json:"create"`
	Success int64 `json:"success"`
	Fail    int64 `json:"fail"`
	Expired int64 `json:"expired"`
	Cancel  int64 `json:"cancel"`
}

type AppJobResultVo struct {
	ID             string `json:"id"`
	NamespaceId    string `json:"namespaceId"`
	Namespace      string `json:"namespace"`
	AppID          string `json:"appId"`
	AppName        string `json:"appName"`
	JobId          string `json:"jobId"`
	JobName        string `json:"jobName"`
	Category       string `json:"category"`
	Model          string `json:"model"`
	Status         string `json:"status"`
	Reason         string `json:"reason"`
	ClientID       string `json:"clientId"`
	MonitorStatus  string `json:"monitorStatus"`
	MonitorPayload string `json:"monitorPayload"`
	TimeSpan       string `json:"timeSpan"`
	StartAt        string `json:"startAt"`
	EndAt          string `json:"endAt"`
	ExpiredAt      string `json:"expiredAt"`
	CreatedAt      string `json:"createdAt"`
	UpdatedAt      string `json:"updatedAt"`
}
