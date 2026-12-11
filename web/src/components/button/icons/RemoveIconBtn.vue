<template>
  <el-popconfirm confirmButtonText="确定" cancelButtonText="取消" iconColor="red" title="确定删除吗？" v-bind="attrs">
    <template #reference>
      <span class="remove-action" title="删除">
        <i class="ri-delete-bin-line"></i>
      </span>
    </template>
  </el-popconfirm>
</template>

<script setup>
const attrs = useAttrs()
</script>

<style lang="scss" scoped>
.remove-action {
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
    color: var(--el-color-danger);
    background-color: var(--el-color-danger-light-9);
  }
}
</style>