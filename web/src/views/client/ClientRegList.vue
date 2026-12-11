<template>
    <TableView :data="data" :page="page" :search="getData" :collapse="false">
        <template #search>
            <el-form :inline="true" class="search-form" @keyup.enter="search">
                <el-form-item label="服务名">
                    <el-input v-model.trim="keyword" placeholder="请输入服务名或客户端IP" clearable class="search-input" />
                </el-form-item>
                <el-form-item>
                    <SearchBtn :onclick="search" />
                    <ResetBtn :onclick="resetSearch" />
                </el-form-item>
            </el-form>
        </template>
        <template #header>
            <RefreshIconBtn :onclick="getData" />
            <span class="cr-stat">服务 {{ stat.appTotal }} 个 · 注册 {{ stat.clientTotal }} 个</span>
        </template>
        <template #header-right>
            <div class="cr-head">
                <span class="cr-ns">{{ nsName }}</span>
                <span class="cr-count">匹配 {{ page.total }} 个服务</span>
            </div>
        </template>
        <template #column>
            <el-table-column type="index" label="序号" width="60" align="center"></el-table-column>
            <el-table-column prop="appName" label="服务" min-width="180" show-overflow-tooltip></el-table-column>
            <el-table-column prop="clientRegCount" label="注册数" width="90" align="center"></el-table-column>
            <el-table-column prop="activeCount" label="可用" width="80" align="center"></el-table-column>
            <el-table-column prop="maxWeight" label="最大权重" width="100" align="center"></el-table-column>
            <el-table-column prop="firstIp" label="首个客户端IP" min-width="150" show-overflow-tooltip></el-table-column>
            <el-table-column prop="startTime" label="开始时间" min-width="180"></el-table-column>
            <el-table-column prop="updateTime" label="最近心跳" min-width="180"></el-table-column>
            <el-table-column fixed="right" label="操作" width="80">
                <template #default="{ row }">
                    <GridRow :span="1">
                        <div>
                            <RowActionBtn icon="ri-computer-line" tip="查看客户端" tone="primary" @click="view(row)" />
                        </div>
                    </GridRow>
                </template>
            </el-table-column>
        </template>
    </TableView>
    <ClientRegView ref="viewRef" />
</template>

<script setup name="ClientRegList">
import { nsId, nsName } from "@/hooks/namespace"

const viewRef = ref()
const keyword = ref("")
const data = ref([])
// current/size/total/pageSizes 由 TableView 的分页组件驱动
const page = reactive({ current: 1, size: 10, total: 0, pageSizes: [10, 20, 50] })
const stat = reactive({ appTotal: 0, clientTotal: 0 })

// 服务端分页 + 服务端过滤, 只返回当页聚合概览(不含客户端明细)
const getData = async () => {
    const res = await $post("natsjob/api/console/client-reg-app-page", {
        namespace: nsName.value,
        keyword: keyword.value,
        current: page.current,
        size: page.size,
    })
    data.value = res?.list ?? []
    page.total = res?.total ?? 0
    stat.appTotal = res?.appTotal ?? 0
    stat.clientTotal = res?.clientTotal ?? 0
}

// 检索: 条件变化后回到第一页
const search = () => {
    page.current = 1
    getData()
}

const resetSearch = () => {
    keyword.value = ""
    search()
}

onMounted(() => {
    getData()
})

watch(nsId, () => {
    page.current = 1
    getData()
})

const view = (row) => {
    viewRef.value?.view(nsName.value, row.appName)
}

</script>

<style lang="scss" scoped>
// 仅本页加高头部上下留白，避免内容贴着顶部显得拥挤（TableView 默认 5px 10px）
:deep(.r-header) {
    padding: 10px 14px;
    align-items: center;
}

.search-form {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 16px;

    :deep(.el-form-item) {
        margin: 0;
    }

    :deep(.el-form-item__label) {
        padding-right: 8px;
        font-size: 13px;
        color: var(--el-text-color-regular);
    }

    .search-input {
        width: 220px;
    }
}

.cr-head {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    min-height: 32px;
    padding: 6px 0;
}

.cr-stat {
    margin-left: 6px;
    font-size: 12px;
    color: var(--el-text-color-secondary);
}

.cr-ns {
    padding: 2px 10px;
    font-size: 12px;
    line-height: 18px;
    color: var(--el-text-color-regular);
    background-color: var(--scrm-bg-color);
    border-radius: 10px;
}

.cr-count {
    font-size: 12px;
    line-height: 18px;
    color: var(--el-text-color-secondary);
}
</style>