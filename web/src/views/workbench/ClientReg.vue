<template>
    <n-card>
        <template #header>
            <div class="cr-head">
                <span class="cr-title">客户端注册</span>
                <span class="cr-chip">{{ nsName }}</span>
            </div>
        </template>
        <template #header-extra>
            <n-countdown ref="countdown" :duration="10000" :active="true" :on-finish="onFinish" />
            <SpaceGap />
            <i class="ri-loop-left-ai-line ri-lg" style="cursor: pointer;" @click="getData"></i>
        </template>

        <div class="cr-list">
            <div class="cr-row">
                <span class="cr-ico"><i class="ri-apps-2-line"></i></span>
                <span class="cr-text">
                    <span class="cr-label">总服务数</span>
                    <span class="cr-desc">命名空间内已创建的服务</span>
                </span>
                <span class="cr-num">{{ stat.appTotal }}</span>
            </div>
            <div class="cr-row">
                <span class="cr-ico cr-ico--online"><i class="ri-pulse-line"></i></span>
                <span class="cr-text">
                    <span class="cr-label">在线服务数</span>
                    <span class="cr-desc">有在线客户端的服务</span>
                </span>
                <span class="cr-num">{{ stat.onlineAppTotal }}</span>
            </div>
            <div class="cr-row">
                <span class="cr-ico cr-ico--client"><i class="ri-computer-line"></i></span>
                <span class="cr-text">
                    <span class="cr-label">注册客户端数</span>
                    <span class="cr-desc">当前注册的客户端实例</span>
                </span>
                <span class="cr-num">{{ stat.clientTotal }}</span>
            </div>
        </div>
    </n-card>
</template>

<script setup>
import { nsId, nsName } from "@/hooks/namespace"

const countdown = ref(null)
const stat = reactive({ appTotal: 0, onlineAppTotal: 0, clientTotal: 0 })

// 首页只取数值统计, 不再拉取注册列表(明细与列表都在客户端注册页)
const getData = async () => {
    const res = await $post("natsjob/api/console/client-reg-stat", {
        namespace: nsName.value,
    })
    stat.appTotal = res?.appTotal ?? 0
    stat.onlineAppTotal = res?.onlineAppTotal ?? 0
    stat.clientTotal = res?.clientTotal ?? 0
}

onMounted(() => {
    getData()
})

const onFinish = () => {
    // 标签页不可见时跳过本次刷新, 避免后台空转
    if (!document.hidden) {
        getData()
    }
    countdown.value?.reset()
}

watch(nsId, () => {
    getData()
})

</script>

<style lang="scss" scoped>
.cr-head {
    display: flex;
    align-items: center;
    gap: 10px;
}

.cr-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--el-text-color-primary);
}

.cr-chip {
    padding: 1px 10px;
    font-size: 12px;
    line-height: 18px;
    color: var(--el-text-color-regular);
    background-color: var(--scrm-bg-color);
    border-radius: 10px;
}

/* 横向一条一条排：每行一项指标，图标 + 名称/说明 + 右侧数值 */
.cr-list {
    display: flex;
    flex-direction: column;
}

.cr-row {
    display: flex;
    gap: 14px;
    align-items: center;
    padding: 15px 6px;
    border-radius: 10px;
    transition: background-color 0.2s ease;

    & + .cr-row {
        border-top: 1px solid #f2f4f7;
    }

    &:hover {
        background-color: #fafbfd;
    }
}

.cr-ico {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    font-size: 17px;
    color: #5c6b7f;
    background-color: #f4f6f9;
    border-radius: 10px;
}

.cr-ico--online {
    color: var(--el-color-success);
    background-color: var(--el-color-success-light-9);
}

.cr-ico--client {
    color: var(--el-color-primary);
    background-color: var(--el-color-primary-light-9);
}

.cr-text {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
}

.cr-label {
    font-size: 13px;
    color: var(--el-text-color-primary);
}

.cr-desc {
    overflow: hidden;
    font-size: 12px;
    color: var(--el-text-color-secondary);
    text-overflow: ellipsis;
    white-space: nowrap;
}

.cr-num {
    margin-left: auto;
    font-size: 30px;
    font-weight: 600;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
    color: var(--el-text-color-primary);
}
</style>