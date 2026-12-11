<template>
    <TableView :data="table.data" :page="page" :search="useTableSearch">
        <template #search>
            <el-form :inline="true" :model="searchForm" :rules="rules" ref="searchRef" label-width="110px">
                <el-form-item label="时间范围">
                    <DateTimeRangePicker v-model:sdate="searchForm.startDate" v-model:edate="searchForm.endDate"
                        style="width: 400px" />
                </el-form-item>
                <el-form-item label="状态" prop="status">
                    <el-input v-model.trim="searchForm.status" clearable placeholder="自定义状态" style="width: 140px"></el-input>
                </el-form-item>
                <el-form-item label="服务名" prop="appName">
                    <el-input v-model.trim="searchForm.appName" clearable style="width: 140px"></el-input>
                </el-form-item>
                <el-form-item label="任务名" prop="jobName">
                    <el-input v-model.trim="searchForm.jobName" clearable style="width: 140px"></el-input>
                </el-form-item>
                <el-form-item label="任务编号" prop="jobId">
                    <el-input v-model.trim="searchForm.jobId" clearable style="width: 160px"></el-input>
                </el-form-item>
                <el-form-item label="客户端" prop="clientId">
                    <el-input v-model.trim="searchForm.clientId" clearable style="width: 140px"></el-input>
                </el-form-item>
                <el-form-item label="场景名称" prop="sceneName">
                    <el-input v-model.trim="searchForm.sceneName" clearable style="width: 140px"></el-input>
                </el-form-item>
                <el-form-item label="说明" prop="reason">
                    <el-input v-model.trim="searchForm.reason" clearable style="width: 140px"></el-input>
                </el-form-item>
                <el-form-item label="监控状态" prop="monitorStatus">
                    <el-input v-model.trim="searchForm.monitorStatus" clearable style="width: 140px"></el-input>
                </el-form-item>
                <el-form-item label="监控随路数据" prop="monitorPayload">
                    <el-input v-model.trim="searchForm.monitorPayload" clearable style="width: 140px"></el-input>
                </el-form-item>
                <el-form-item style="margin-left: 10px">
                    <SearchBtn :onclick="useTableSearchFormSubmit" />
                    <ResetBtn :onclick="useTableSearchResetLoad" />
                </el-form-item>
            </el-form>
        </template>
        <template #header>
            <RefreshIconBtn :onclick="useTableSearch" />
            <el-divider direction="vertical" />
            <n-button tertiary type="primary" round size="small">
                命名空间 {{ nsName }}
            </n-button>
        </template>
        <template #column>
            <el-table-column type="index" label="序号" width="60" align="center"></el-table-column>
            <el-table-column prop="id" label="编号" min-width="180"></el-table-column>
            <el-table-column prop="parentId" label="父任务" min-width="180"></el-table-column>
            <el-table-column prop="status" label="状态" width="100">
                <template #default="{ row }">
                    <el-text v-if="row.status == 'success'" type="success">{{ row.status }}</el-text>
                    <el-text v-else-if="row.status == 'fail'" type="danger">{{ row.status }}</el-text>
                    <el-text v-else-if="row.status == 'expired'" type="warning">{{ row.status }}</el-text>
                    <el-text v-else-if="row.status == 'cancel'" type="info">{{ row.status }}</el-text>
                    <span v-else>{{ row.status }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="reason" label="说明" min-width="360" show-overflow-tooltip></el-table-column>
            <el-table-column prop="sceneId" label="场景 ID" min-width="140" show-overflow-tooltip></el-table-column>
            <el-table-column prop="sceneName" label="场景名称" min-width="160" show-overflow-tooltip></el-table-column>
            <el-table-column prop="appName" label="服务" min-width="160" show-overflow-tooltip></el-table-column>
            <el-table-column prop="jobName" label="任务名" min-width="180" show-overflow-tooltip></el-table-column>
            <el-table-column prop="clientId" label="客户端" min-width="140" show-overflow-tooltip></el-table-column>
            <el-table-column prop="timeSpan" label="耗时" width="110">
                <template #default="{ row }">
                    {{ $tools.formatMs(row.timeSpan) }}
                </template>
            </el-table-column>
            <el-table-column prop="startAt" label="开始时间" min-width="180"></el-table-column>
            <el-table-column prop="endAt" label="结束时间" min-width="180"></el-table-column>
            <el-table-column prop="monitorStatus" label="监控状态" min-width="120" show-overflow-tooltip></el-table-column>
            <el-table-column prop="monitorPayload" label="监控随路数据" min-width="160" show-overflow-tooltip></el-table-column>
        </template>
    </TableView>
</template>

<script setup name="JobResultAggSub">
import { nsId, nsName } from "@/hooks/namespace"

//子任务状态允许手动定义, 用文本框模糊匹配, 不限定枚举
//按命名空间全局检索子任务结果, 额外支持客户端 / 场景过滤
const {
    table,
    page,
    searchForm,
    rules,
    searchRef,
    useTableSearch,
    useTableSearchFormSubmit,
    useTableSearchResetLoad,
} = useTable({
    api: "natsjob/api/app-job-sub-result/agg",
    searchFields: {
        namespaceId: nsId.value,
        startDate: null,
        endDate: null,
        status: null,
        appName: null,
        jobName: null,
        jobId: null,
        clientId: null,
        sceneName: null,
        reason: null,
        monitorStatus: null,
        monitorPayload: null,
    },
})

onMounted(() => {
    useTableSearch()
})

//切换命名空间后带上新 id 回到第一页重新检索
watch(nsId, (val) => {
    searchForm.namespaceId = val
    page.current = 1
    useTableSearch()
})
</script>

<style lang="scss" scoped></style>