package strutil

import (
	"strconv"
	"strings"
)

func ToStr(value int64) string {
	return strconv.FormatInt(value, 10)
}
func ToInt64(s string) (i int64, err error) {
	return strconv.ParseInt(s, 10, 64)
}
func ToInt64OrZero(s string) int64 {
	i, err := strconv.ParseInt(s, 10, 64)
	if err != nil {
		return 0
	}
	return i
}
func JoinByDot(parts ...string) string {
	if len(parts) == 0 {
		return ""
	}

	// 估算总长度：各部分长度 + (n-1) 个分隔符
	totalLen := len(parts) - 1
	for _, p := range parts {
		totalLen += len(p)
	}

	var builder strings.Builder
	builder.Grow(totalLen)
	for i, p := range parts {
		if i > 0 {
			builder.WriteByte('.')
		}
		builder.WriteString(p)
	}
	return builder.String()
}

func Join(parts ...string) string {
	if len(parts) == 0 {
		return ""
	}
	// 估算总长度：各部分长度 + (n-1) 个分隔符
	totalLen := len(parts) - 1
	for _, p := range parts {
		totalLen += len(p)
	}

	var builder strings.Builder
	builder.Grow(totalLen)
	for _, p := range parts {
		builder.WriteString(p)
	}
	return builder.String()
}

// NatsAddr 从 NATS 地址中截取主机地址(ip:端口), 去掉协议与账号密码
// 例: nats://user:pass@10.1.2.3:4222 -> 10.1.2.3:4222
// 控制台只展示该结果, 避免把账号密码带到前端
func NatsAddr(raw string) string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return ""
	}
	// 去掉账号密码, 取最后一个 @ 之后(密码里可能含 @)
	if i := strings.LastIndex(raw, "@"); i >= 0 {
		raw = raw[i+1:]
	}
	// 去掉协议
	if i := strings.Index(raw, "://"); i >= 0 {
		raw = raw[i+3:]
	}
	// 去掉路径、查询参数等后缀
	if i := strings.IndexAny(raw, "/?#"); i >= 0 {
		raw = raw[:i]
	}
	return strings.TrimSpace(raw)
}
