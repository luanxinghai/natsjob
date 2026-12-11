<template>
    <TableView :data="table.data" :page="page" :search="useTableSearch" :collapse="false">
        <template #search>
            <el-form :inline="true" :model="searchForm" :rules="rules" ref="searchRef" class="search-form"
                @keyup.enter="useTableSearchFormSubmit">
                <el-form-item label="服务名" prop="name">
                    <el-input v-model.trim="searchForm.name" placeholder="请输入服务名" clearable class="search-input" />
                </el-form-item>
                <el-form-item>
                    <SearchBtn :onclick="useTableSearchFormSubmit" />
                    <ResetBtn :onclick="useTableSearchResetLoad" />
                </el-form-item>
            </el-form>
        </template>
        <template #header>
            <CreateBtn :onclick="createData" />
            <RefreshIconBtn :onclick="useTableSearch" />
        </template>
        <template #column>
            <el-table-column type="index" width="50"></el-table-column>
            <el-table-column prop="id" label="编号" min-width="180"></el-table-column>
            <el-table-column prop="name" label="服务名" min-width="200"></el-table-column>
            <el-table-column prop="description" label="说明" min-width="200"></el-table-column>
            <el-table-column prop="namespaceId" label="命名空间编号" min-width="160"></el-table-column>
            <el-table-column prop="createdAt" label="创建日期" min-width="180"></el-table-column>
            <el-table-column prop="updatedAt" label="更新日期" min-width="180"></el-table-column>
            <el-table-column fixed="right" label="操作" width="160">
                <template #default="{ row }">
                    <GridRow :span="4" gap="4">
                        <div>
                            <RowActionBtn icon="ri-pencil-line" tip="编辑" @click="editData(row)" />
                        </div>
                        <div>
                            <RemoveIconBtn @confirm="useTableRemove(row.id)" />
                        </div>
                        <div>
                            <RowActionBtn icon="ri-list-check-2" tip="任务列表" tone="primary" @click="jobTab(row)" />
                        </div>
                        <div>
                            <RowActionBtn icon="ri-computer-line" tip="客户端注册" tone="primary" @click="view(row)" />
                        </div>
                    </GridRow>
                </template>
            </el-table-column>
        </template>
    </TableView>
    <AppEdit ref="editRef" @load="useTableSearch" />
    <ClientRegView ref="viewRef" />
</template>

<script setup name="AppList">
import { nsId, nsName } from "@/hooks/namespace"
import { watch } from "vue"
const editRef = ref()
const viewRef = ref()
const {
    table,
    page,
    useTableSearchFormSubmit,
    useTableRemove,
    useTableSearch,
    searchRef,
    useTableSearchReset,
    useTableSearchResetLoad,
    useTableDownload,
    searchForm
} = useTable(
    {
        api: 'natsjob/api/app',
        excelName: '',
        searchFields: {
            namespaceId: nsId.value,
            name: null
        }
    }
)

onMounted(() => {
    useTableSearch()
})

const createData = () => {
    editRef.value.createData({
        namespaceId: nsId.value,
    })
}

const editData = (row) => {
    editRef.value.editData(row)
}

const router = useRouter();
const jobTab = (row) => {
    router.push({
        name: "JobList",
        params: {
            cmd: "detail",
            namespaceId: nsId.value,
            appId: row.id,
            jobName: row.name
        },
        meta: {
            title: "任务列表",
        },
    });
}

watch(nsId, () => {
    searchForm.namespaceId = nsId.value
    useTableSearch()
})

const view = (row) => {
    viewRef.value.view(nsName, row.name)
}


</script>

<style lang="scss" scoped>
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
</style>