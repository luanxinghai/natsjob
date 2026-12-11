<template>
    <n-card title="当前服务缓存">
        <template #header-extra>
            <n-countdown ref="countdown" :duration="60000" :active="true" :on-finish="onFinish" />
            <SpaceGap />
            <i class="ri-loop-left-ai-line ri-lg" style="cursor: pointer;" @click="getData"></i>
        </template>

        <div class="cst-grid">
            <div class="cst-tile" v-for="item in stats" :key="item.key" :class="{ 'cst-tile--wide': item.wide }">
                <span class="cst-ico"><i :class="item.icon"></i></span>
                <span class="cst-body">
                    <span class="cst-label">{{ item.label }}</span>
                    <span class="cst-num" :class="item.cls">{{ item.value }}</span>
                </span>
            </div>
        </div>
    </n-card>
</template>

<script setup>
const countdown = ref(null)
const data = ref({})
const getData = async () => {
    const res = await $post("natsjob/api/console/cache/stat")
    data.value = res ?? {}
}

// icon 用 remixicon 线条图标, 与卡片其它图标的画风保持一致
const stats = computed(() => [
    { key: "app", label: "服务数", icon: "ri-apps-2-line", value: data.value?.appTotal ?? "-" },
    { key: "job", label: "任务数", icon: "ri-file-list-3-line", value: data.value?.jobTotal ?? "-" },
    { key: "values", label: "主缓存数", icon: "ri-database-2-line", cls: "cst-num--primary", value: data.value?.valuesTotal ?? "-" },
    { key: "sub", label: "子缓存数", icon: "ri-stack-line", cls: "cst-num--primary", value: data.value?.subTotal ?? "-" },
    { key: "dbChan", label: "数据库并发", icon: "ri-line-chart-line", cls: "cst-num--success", wide: true, value: data.value?.dbChanTotal ?? "-" },
])

onMounted(() => {
    getData();
});

const onFinish = () => {
    if (!document.hidden) {
        getData()
    }
    countdown.value?.reset()
}

</script>

<style lang="scss" scoped>
.cst-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
}

.cst-tile {
    display: flex;
    gap: 10px;
    align-items: center;
    min-width: 0;
    padding: 12px 14px;
    background-color: #f7f9fc;
    border-radius: 12px;

    &--wide {
        grid-column: span 2;
    }
}

// 图标底片：与「客户端注册」卡片同一套规格，统一淡蓝配色
.cst-ico {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    font-size: 17px;
    color: var(--el-color-primary);
    background-color: var(--el-color-primary-light-9);
    border-radius: 10px;
}

.cst-body {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
}

.cst-label {
    font-size: 12px;
    color: var(--el-text-color-secondary);
}

.cst-num {
    font-size: 22px;
    font-weight: 600;
    line-height: 26px;
    font-variant-numeric: tabular-nums;
    color: var(--el-text-color-primary);

    &--primary {
        color: var(--el-color-primary);
    }

    &--success {
        color: var(--el-color-success);
    }
}
</style>