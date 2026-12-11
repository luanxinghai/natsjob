<template>
    <el-tooltip :content="tip" placement="top" :show-after="200" :disabled="!tip">
        <span class="row-action" :class="[`row-action--${tone}`, { 'is-disabled': disabled }]" @click="onClick">
            <i :class="icon"></i>
        </span>
    </el-tooltip>
</template>

<script setup>
const props = defineProps({
    // 图标类名, 统一用 remixicon 线条图标
    icon: {
        type: String,
        required: true,
    },
    // hover 提示文案
    tip: {
        type: String,
        default: "",
    },
    // 语义色: default 中性 / primary 主色 / danger 危险
    tone: {
        type: String,
        default: "default",
    },
    disabled: {
        type: Boolean,
        default: false,
    },
})
const emit = defineEmits(["click"])
const onClick = (event) => {
    if (props.disabled) {
        return
    }
    emit("click", event)
}
</script>

<style lang="scss" scoped>
.row-action {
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
    }

    &:hover {
        color: var(--el-text-color-primary);
        background-color: var(--el-fill-color-light);
    }

    &--primary:hover {
        color: var(--el-color-primary);
        background-color: var(--el-color-primary-light-9);
    }

    &--danger:hover {
        color: var(--el-color-danger);
        background-color: var(--el-color-danger-light-9);
    }

    &.is-disabled {
        color: var(--el-text-color-disabled);
        cursor: not-allowed;
        background-color: transparent;
    }
}
</style>