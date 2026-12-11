<template>
    <span class="master-badge" :class="isMaster ? 'master-badge--master' : 'master-badge--slave'">
        <Dot :type="isMaster ? 'success' : 'info'" />
        {{ isMaster ? "主节点" : "从节点" }}
    </span>
</template>

<script setup>
defineProps({
    // 是否主节点
    isMaster: {
        type: Boolean,
        default: false,
    },
})
</script>

<style lang="scss" scoped>
.master-badge {
    display: inline-flex;
    flex: none;
    gap: 6px;
    align-items: center;
    padding: 4px 14px;
    font-size: 13px;
    font-weight: 500;
    line-height: 20px;
    border-radius: 999px;

    &--master {
        color: var(--scrm-color-success);
        background-color: var(--el-color-success-light-9);
    }

    &--slave {
        // 从节点是正常状态, 用中性灰, 避免红色被误读成故障/错误
        color: var(--el-text-color-regular);
        background-color: var(--el-fill-color-light);
    }
}
</style>