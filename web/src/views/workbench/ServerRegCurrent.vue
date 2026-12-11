<template>
    <n-card title="当前服务端注册">
        <template #header-extra>
            <n-countdown ref="countdown" :duration="10000" :active="true" :on-finish="onFinish" />
            <SpaceGap />
            <i class="ri-loop-left-ai-line ri-lg" style="cursor: pointer;" @click="getData"></i>
        </template>

        <div class="src-body">
            <div class="src-badges">
                <MasterBadge :is-master="data.isMaster" />
                <span class="src-badge" :class="data.natsConnect ? 'src-badge--ok' : 'src-badge--bad'">
                    <Dot :type="data.natsConnect ? 'success' : 'danger'" />
                    {{ data.natsConnect ? "NATS 正常连接" : "NATS 连接断开" }}
                </span>
                <el-tooltip v-if="data.natsError" placement="top" effect="dark" :show-after="150">
                    <template #content>
                        <div class="src-nats-err">
                            <div v-if="data.natsErrorTime" class="src-nats-err__at">最近失败：{{ data.natsErrorTime }}</div>
                            <div class="src-nats-err__msg">{{ data.natsError }}</div>
                        </div>
                    </template>
                    <i class="ri-error-warning-fill src-nats-err__btn" />
                </el-tooltip>
            </div>

            <div class="src-hero">
                <div class="src-hero__col">
                    <span class="src-ip" :title="data.systemInfo?.machineIp">{{ data.systemInfo?.machineIp ?? "-" }}</span>
                    <span class="src-sub">服务端节点 IP</span>
                </div>
                <div class="src-hero__col">
                    <span class="src-ip" :title="natsAddr(data.natsUrl)">{{ natsAddr(data.natsUrl) || "-" }}</span>
                    <span class="src-sub">当前所连 NATS</span>
                </div>
            </div>

            <div class="src-tiles">
                <div class="src-tile">
                    <span class="src-tile__label">节点 ID</span>
                    <el-tooltip :content="data.id || '-'" placement="top">
                        <span class="src-tile__value">{{ data.id || "-" }}</span>
                    </el-tooltip>
                </div>
                <div class="src-tile">
                    <span class="src-tile__label">
                        开始时间
                        <em v-if="elapsed" class="src-tile__elapsed">{{ elapsed }}</em>
                    </span>
                    <span class="src-tile__value" :title="data.startTime">{{ data.startTime || "-" }}</span>
                </div>
                <div class="src-tile">
                    <span class="src-tile__label">心跳时间</span>
                    <span class="src-tile__value" :title="data.updateTime">{{ data.updateTime || "-" }}</span>
                </div>
            </div>
        </div>
    </n-card>
</template>

<script setup>
import { natsAddr } from "@/hooks/format"
import { timeAgo } from "@/utils/tools"

const countdown = ref(null)
//运行时长 = 当前时间 - 开始时间, 每分钟刷新一次
const elapsed = ref("")
let elapsedTimer = null
const data = ref({
    id: "",
    startTime: "",
    updateTime: "",
    isMaster: false,
    natsConnect: false,
    natsUrl: "",
    //连接异常时后端返回的失败原因与时间, 正常时为空
    natsError: "",
    natsErrorTime: "",
})
const getData = async () => {
    const res = await $post("natsjob/api/console/current-server-reg")
    data.value = res ?? {}
    updateElapsed()
}

const updateElapsed = () => {
    elapsed.value = timeAgo(data.value.startTime)
}

onMounted(() => {
    getData();
    //运行时长每分钟轮询一次
    elapsedTimer = setInterval(updateElapsed, 60 * 1000)
});

onBeforeUnmount(() => {
    if (elapsedTimer) {
        clearInterval(elapsedTimer)
        elapsedTimer = null
    }
})

const onFinish = () => {
    if (!document.hidden) {
        getData()
    }
    countdown.value?.reset()
}

</script>

<style lang="scss" scoped>
.src-body {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.src-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
}

.src-badge {
    display: inline-flex;
    gap: 6px;
    align-items: center;
    padding: 4px 14px;
    font-size: 13px;
    font-weight: 500;
    line-height: 20px;
    border-radius: 999px;

    &--ok {
        color: var(--scrm-color-success);
        background-color: var(--el-color-success-light-9);
    }

    &--bad {
        color: var(--scrm-color-danger);
        background-color: var(--el-color-danger-light-9);
    }
}

.src-hero {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 10px;
    padding: 14px 16px;
    background-color: #f7f9fc;
    border-radius: 12px;
}

.src-hero__col {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
}

.src-ip {
    overflow: hidden;
    font-size: 24px;
    font-weight: 600;
    line-height: 30px;
    font-variant-numeric: tabular-nums;
    color: var(--el-text-color-primary);
    text-overflow: ellipsis;
    white-space: nowrap;
}

.src-sub {
    font-size: 12px;
    color: var(--el-text-color-secondary);
}

.src-tiles {
    display: grid;
    //三块等宽, 节点 ID 过长时省略号截断, 悬停 title 可看全
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
}

.src-tile {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
    padding: 11px 13px;
    background-color: #f7f9fc;
    border-radius: 12px;

&__label {
        display: flex;
        gap: 6px;
        align-items: center;
        font-size: 11px;
        color: var(--el-text-color-secondary);
    }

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

    &__value {
        overflow: hidden;
        font-size: 13px;
        font-weight: 600;
        color: var(--el-text-color-primary);
        text-overflow: ellipsis;
        white-space: nowrap;
    }
}

// 连接异常：默认只显示一枚红色图标，悬停才展开失败原因
.src-nats-err__btn {
    display: inline-flex;
    align-items: center;
    font-size: 17px;
    color: var(--el-color-danger);
    cursor: pointer;
    transition: transform 0.15s ease;

    &:hover {
        transform: translateY(-1px) scale(1.08);
    }
}

.src-nats-err {
    max-width: 380px;
    line-height: 1.6;
    white-space: normal;

    &__at {
        font-size: 11px;
        opacity: 0.72;
    }

    &__msg {
        font-size: 12px;
        word-break: break-all;
    }
}
</style>