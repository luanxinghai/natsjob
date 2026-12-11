<template>
    <el-tooltip content="刷新" placement="top" :show-after="200">
        <span class="refresh-action" @click="onClick">
            <i class="ri-refresh-line"></i>
        </span>
    </el-tooltip>
</template>

<script setup>
const attrs = useAttrs()
const props = defineProps({
    data: {
        type: Function,
        required: false,
        default: () => { },
    }
})
// 兼容两种用法: <RefreshIconBtn :onclick="fn" /> 与 :data="fn", 只触发一次
const onClick = (event) => {
    if (typeof attrs.onclick === "function") {
        attrs.onclick(event)
        return
    }
    props.data(event)
}
</script>

<style lang="scss" scoped>
.refresh-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 8px;
    color: var(--el-text-color-secondary);
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;

    i {
        font-size: 16px;
        line-height: 1;
        transition: transform 0.35s ease;
    }

    &:hover {
        color: var(--el-color-primary);
        background-color: var(--el-color-primary-light-9);
    }

    &:hover i {
        transform: rotate(180deg);
    }
}
</style>