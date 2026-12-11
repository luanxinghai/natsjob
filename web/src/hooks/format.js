// NATS 地址可能带账号密码(如 nats://user:pass@ip:4222), 页面只展示 ip:端口
// 后端已做同样截取, 这里作为旧后端的兜底, 避免凭据透出到页面
export const natsAddr = (url) => {
    let s = String(url || "").trim()
    if (!s) {
        return ""
    }
    // 去掉账号密码, 取最后一个 @ 之后(密码里可能含 @)
    const at = s.lastIndexOf("@")
    if (at >= 0) {
        s = s.slice(at + 1)
    }
    // 去掉协议
    const scheme = s.indexOf("://")
    if (scheme >= 0) {
        s = s.slice(scheme + 3)
    }
    // 去掉路径、查询参数等后缀
    const cut = s.search(/[/?#]/)
    if (cut >= 0) {
        s = s.slice(0, cut)
    }
    return s
}