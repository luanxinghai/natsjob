<template>
    <el-button type="primary" class="text-action">
        <i class="ri-add-line text-action__icon"></i>{{ name }}
    </el-button>
</template>

<script setup>
const name = defineModel("name", {
    type: String,
    default: '新增',
})
</script>

<style lang="scss" scoped>
.text-action {
    height: 32px;
    padding: 0 14px;
    border-radius: 8px;
    font-size: 13px;

    &__icon {
        margin-right: 5px;
        font-size: 15px;
        vertical-align: -1px;
    }
}
</style>