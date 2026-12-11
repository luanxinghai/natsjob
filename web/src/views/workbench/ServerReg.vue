<template>
    <n-card title="服务端注册">
        <template #header-extra>
            <n-countdown ref="countdown" :duration="10000" :active="true" :on-finish="onFinish" />
            <SpaceGap />
            <i class="ri-loop-left-ai-line ri-lg" style="cursor: pointer;" @click="getData"></i>
        </template>

        <div class="srv-list" v-if="data.length">
            <div class="srv-item" v-for="row in data" :key="row.id">
                <div class="srv-row--main">
                    <MasterBadge :is-master="row.isMaster" />
                    <span class="srv-ip" :title="row.systemInfo?.machineIp">{{ row.systemInfo?.machineIp ?? "-" }}</span>
                    <span class="srv-caps">
                        <span class="srv-cap" title="本程序进程占用的 CPU (processCpuUsage)">
                            程序 CPU<em>{{ row.systemInfo?.processCpuUsage ?? "-" }}</em>
                        </span>
                        <span class="srv-cap" title="本程序进程占用的内存 (processMemoryRss)">
                            程序内存<em>{{ row.systemInfo?.processMemoryRss ?? "-" }}</em>
                        </span>
                    </span>
                    <el-button link type="primary" class="srv-more" @click="view(row)">详情</el-button>
                </div>

                <div class="srv-specs">
                    <span class="srv-specs__label">主机规格</span>
                    <span class="srv-spec">架构<em>{{ row.systemInfo?.machineArchitecture ?? "-" }}</em></span>
                    <span class="srv-sep">·</span>
                    <span class="srv-spec">核数<em>{{ row.systemInfo?.machineCpuCores ?? "-" }}</em></span>
                    <span class="srv-sep">·</span>
                    <span class="srv-spec">总内存<em>{{ row.systemInfo?.machineMemoryTotal ?? "-" }}</em></span>
                </div>

                <div class="srv-times">
                    <span class="srv-time">
                        <span class="srv-time__label">节点 ID</span>
                        <el-tooltip :content="row.id || '-'" placement="top">
                            <span class="srv-time__value">{{ row.id ?? "-" }}</span>
                        </el-tooltip>
                    </span>
                    <span class="srv-time">
                        <span class="srv-time__label">
                            开始时间
                            <em v-if="elapsedMap[row.id]" class="srv-time__elapsed">{{ elapsedMap[row.id] }}</em>
                        </span>
                        <span class="srv-time__value" :title="row.startTime">{{ row.startTime ?? "-" }}</span>
                    </span>
                    <span class="srv-time">
                        <span class="srv-time__label">心跳时间</span>
                        <span class="srv-time__value" :title="row.updateTime">{{ row.updateTime ?? "-" }}</span>
                    </span>
                </div>
            </div>
        </div>
        <el-empty :image-size="70" description="暂无服务端注册" v-else />
    </n-card>
    <ServerRegView ref="viewRef" />
</template>

<script setup>
import { nsId, nsName } from "@/hooks/namespace"
import { timeAgo } from "@/utils/tools"
const countdown = ref(null)
const viewRef = ref()
const searchFields = reactive({
    namespace: nsName
})
const data = ref([])
//每行的运行时长 = 当前时间 - 开始时间, 每分钟跟着定时器刷新
const elapsedMap = ref({})
let elapsedTimer = null
const refreshElapsed = () => {
    const next = {}
    data.value.forEach((row) => {
        next[row.id] = timeAgo(row.startTime)
    })
    elapsedMap.value = next
}
const getData = async () => {
    searchFields.namespace = nsName
    const res = await $post("natsjob/api/console/server-reg", searchFields)
    data.value = res ?? []
    refreshElapsed()
}

onMounted(() => {
    getData();
    elapsedTimer = setInterval(refreshElapsed, 60 * 1000)
});

onBeforeUnmount(() => {
    if (elapsedTimer) {
        clearInterval(elapsedTimer)
        elapsedTimer = null
    }
})

const onFinish = () => {
    getData();
    countdown.value?.reset()
}
const view = (row) => {
    //详情里要能看全节点 ID, 一并带进去
    viewRef.value.view({ ...row.systemInfo, id: row.id })
}
</script>

<style lang="scss" scoped>
.srv-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

/* 一个节点一张横条：主信息 / 机器规格 / 时间信息三层，统一中性边框 */
.srv-item {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 15px 18px 16px;
    background-color: #fff;
    border: 1px solid #f0f2f5;
    border-radius: 14px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    &:hover {
        border-color: var(--el-color-primary-light-7);
        box-shadow: 0 3px 14px rgb(31 45 61 / 6%);
    }
}

.srv-row--main {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 14px;
    align-items: center;
}

.srv-ip {
    overflow: hidden;
    min-width: 110px;
    font-size: 15px;
    font-weight: 600;
    line-height: 22px;
    color: var(--el-text-color-primary);
    text-overflow: ellipsis;
    white-space: nowrap;
}

.srv-caps {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-left: auto;
}

.srv-cap {
    display: inline-flex;
    gap: 6px;
    align-items: baseline;
    padding: 3px 10px;
    font-size: 12px;
    line-height: 16px;
    color: var(--el-text-color-secondary);
    background-color: #f5f7fa;
    border-radius: 8px;

    em {
        font-style: normal;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--el-text-color-primary);
    }
}

.srv-more {
    flex: none;
    font-size: 12px;
}

.srv-specs {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 8px;
    align-items: baseline;
    min-width: 0;

    &__label {
        margin-right: 2px;
        font-size: 11px;
        color: var(--el-text-color-secondary);
    }
}

.srv-spec {
    display: inline-flex;
    gap: 5px;
    align-items: baseline;
    font-size: 12px;
    color: var(--el-text-color-secondary);
    white-space: nowrap;

    em {
        font-style: normal;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--el-text-color-primary);
    }
}

.srv-sep {
    font-size: 12px;
    color: #dcdfe6;
}

/* 时间三项：一行三列，标签小灰字在上、值放大加粗在下 */
.srv-times {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px 16px;
    padding-top: 10px;
    border-top: 1px solid #f4f6f9;
}

.srv-time {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;

    //运行时长：跟在「开始时间」标签右侧的小胶囊, 不单独占一行
    &__elapsed {
        padding: 1px 7px;
        font-size: 11px;
        font-style: normal;
        font-weight: 500;
        color: var(--el-color-primary);
        background-color: var(--el-color-primary-light-9);
        border-radius: 999px;
        white-space: nowrap;
    }

    &__label {
        display: flex;
        gap: 4px;
        align-items: center;
        font-size: 11px;
        line-height: 15px;
        color: var(--el-text-color-secondary);
    }

    &__value {
        overflow: hidden;
        font-size: 13px;
        font-weight: 500;
        line-height: 18px;
        color: var(--el-text-color-regular);
        font-variant-numeric: tabular-nums;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
}
</style>