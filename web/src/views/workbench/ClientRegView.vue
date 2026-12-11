<template>
    <el-dialog v-model="dialogFormVisible" title="客户端注册详情" width="60%" draggable destroy-on-close center>
        <div class="nats-hint" v-if="nodeNatsUrl">
            本节点所连 NATS：<em>{{ natsAddr(nodeNatsUrl) }}</em>
        </div>
        <el-empty :image-size="200" v-if="data.length === 0" />
        <template v-for="item in data">
            <n-card>
                <el-descriptions class="margin-top" :column="2" border>
                    <el-descriptions-item :span="2">
                        <template #label>
                            <div class="cell-item">
                                节点 ID
                            </div>
                        </template>
                        <span class="node-id">{{ item.id || "-" }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template #label>
                            <div class="cell-item">
                                命名空间
                            </div>
                        </template>
                        {{ item.namespace }}
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template #label>
                            <div class="cell-item">
                                服务
                            </div>
                        </template>
                        {{ item.appName }}
                    </el-descriptions-item>

                    <el-descriptions-item>
                        <template #label>
                            <div class="cell-item">
                                ip
                            </div>
                        </template>
                        {{ item.ip }}
                    </el-descriptions-item>

                    <el-descriptions-item>
                        <template #label>
                            <div class="cell-item">
                                NATS 连接
                            </div>
                        </template>
                        {{ natsAddr(item.natsUrl) || "客户端未上报" }}
                    </el-descriptions-item>

                    <el-descriptions-item>
                        <template #label>
                            <div class="cell-item">
                                权重
                            </div>
                        </template>
                        {{ item.weight }}
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template #label>
                            <div class="cell-item">
                                开始时间
                            </div>
                        </template>
                        {{ item.startTime }}
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template #label>
                            <div class="cell-item">
                                更新时间
                            </div>
                        </template>
                        {{ item.updateTime }}
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template #label>
                            <div class="cell-item">
                                机器CPU/内存使用率
                            </div>
                        </template>
                        {{ item.machineCpuUsage || "-" }}<el-divider direction="vertical" />
                        {{ item.machineMemoryUsage || "-" }}
                    </el-descriptions-item>
                    <el-descriptions-item>
                        <template #label>
                            <div class="cell-item">
                                客户端cpu使用率/内存占用
                            </div>
                        </template>
                        {{ item.processCpuUsage || "-" }}<el-divider direction="vertical" />
                        {{ item.processMemoryRss || "-" }}
                    </el-descriptions-item>
                </el-descriptions>
            </n-card>
            <div style="height:20px"></div>
        </template>
    </el-dialog>
</template>

<script setup>
import { natsAddr } from "@/hooks/format"

const searchFields = reactive({
    namespace: "",
    appName: ""
})

const data = ref([])
const nodeNatsUrl = ref("")
const dialogFormVisible = ref(false);

// 客户端是否上报 NATS 地址取决于客户端 SDK, 同时把本节点所连的 NATS 作为参照展示
const getNodeNats = async () => {
    const res = await $post("natsjob/api/console/current-server-reg")
    nodeNatsUrl.value = res?.natsUrl || ""
}

const getData = async () => {
    const res = await $post("natsjob/api/console/client-reg-app", searchFields)
    data.value = res || []
}

const view = (nsName, appName) => {
    searchFields.namespace = nsName
    searchFields.appName = appName
    getData()
    getNodeNats()
    dialogFormVisible.value = true;
}

defineExpose({
    view
})
</script>

<style lang="scss" scoped>
// 详情里的节点 ID 完整展示, 不截断
.node-id {
    font-weight: 600;
    word-break: break-all;
}

.nats-hint {
    margin-bottom: 12px;
    padding: 8px 12px;
    font-size: 12px;
    color: var(--el-text-color-secondary);
    background-color: #f7f9fc;
    border-radius: 8px;

    em {
        font-style: normal;
        font-weight: 600;
        color: var(--el-text-color-primary);
    }
}
</style>
