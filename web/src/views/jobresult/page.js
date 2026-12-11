export default [
  {
    path: "/job/result/list/:cmd/:jobId?/:jobName?",
    name: "JobResultList",
    component: "JobResultList",
    meta: {
      title: "任务结果列表",
      type: "menu",
      keepAlive: true,
      ifont: "",
      affix: false,
      closeTag: true,
    },
  },
  {
    //任务结果聚合 - 任务结果数据: 只按命名空间全局检索
    path: "/job/result/agg",
    name: "JobResultAgg",
    component: "JobResultAgg",
    meta: {
      title: "任务结果聚合",
      type: "menu",
      keepAlive: true,
      ifont: "",
      affix: false,
      closeTag: true,
    },
  },
  {
    //任务结果聚合 - 任务结果子数据
    path: "/job/result/agg-sub",
    name: "JobResultAggSub",
    component: "JobResultAggSub",
    meta: {
      title: "任务结果子聚合",
      type: "menu",
      keepAlive: true,
      ifont: "",
      affix: false,
      closeTag: true,
    },
  },
]
