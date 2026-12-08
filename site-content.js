/*
 * 明日只需要更新下面两类内容：
 * 1. DOUYIN_METRICS：填入经过确认的抖音播放、完播等数据。
 * 2. PORTFOLIO_WORKS 中的 poster / video：接入最终入选视频与封面。
 * 页面结构、岗位文案、项目说明和交互不需要再次改动。
 */

window.DOUYIN_METRICS = null;

window.PORTFOLIO_CATEGORY_LABELS = {
  "ai-recreation": "AI 真人复刻",
  "real-shoot": "真人实拍",
  "ai-batch": "AI 批量作品",
};

window.PORTFOLIO_WORKS = [
  {
    id: "ai-recreation-01",
    title: "人物一致性与真实感",
    category: "ai-recreation",
    summary: "从参考人物、服装与镜头关系入手，控制人物身份、面部质感和整体写实程度，避免成片出现明显的生成感。",
    role: "参考拆解 / 提示词设计 / 生成迭代 / 成片质检",
    metrics: "评估重点：人物一致性、皮肤质感、服装还原",
    poster: "",
    video: "",
    tone: "rose",
  },
  {
    id: "ai-recreation-02",
    title: "服装细节与商品还原",
    category: "ai-recreation",
    summary: "围绕服装电商表达，优先保证版型、颜色、材质与关键设计点的可识别度，再处理人物动作和场景氛围。",
    role: "商品要点提取 / 服装约束 / 镜头生成 / 细节复核",
    metrics: "评估重点：版型、颜色、材质、设计细节",
    poster: "",
    video: "",
    tone: "jade",
  },
  {
    id: "ai-recreation-03",
    title: "动作节奏与镜头复现",
    category: "ai-recreation",
    summary: "拆分参考视频中的动作节拍、机位变化和展示顺序，通过多轮生成与筛选，保留最接近真人表演的版本。",
    role: "动作拆解 / 节奏规划 / 生成迭代 / 后期整理",
    metrics: "评估重点：动作自然度、镜头连贯性、节奏完成度",
    poster: "",
    video: "",
    tone: "gold",
  },
  {
    id: "real-shoot-01",
    title: "服装种草镜头执行",
    category: "real-shoot",
    summary: "根据服装卖点组织全身、半身与细节镜头，让模特动作、镜头距离和剪辑节奏共同服务商品展示。",
    role: "拍摄执行 / 镜头组织 / 动作沟通 / 后期剪辑",
    metrics: "交付重点：卖点清晰、动作自然、节奏紧凑",
    poster: "",
    video: "",
    tone: "sand",
  },
  {
    id: "real-shoot-02",
    title: "多场景商业内容表达",
    category: "real-shoot",
    summary: "针对不同服装风格与拍摄场景调整构图、人物状态和画面节奏，保证内容既有观看感，也保留商品信息。",
    role: "现场执行 / 场景判断 / 节奏控制 / 服装展示",
    metrics: "交付重点：场景适配、人物状态、商品识别度",
    poster: "",
    video: "",
    tone: "slate",
  },
  {
    id: "real-shoot-03",
    title: "从拍摄到成片交付",
    category: "real-shoot",
    summary: "把内容目标落实为镜头清单与现场动作，并完成素材选择、剪辑和成片检查，减少拍摄与后期之间的信息损耗。",
    role: "内容拆解 / 拍摄执行 / 素材筛选 / 剪辑交付",
    metrics: "交付重点：执行完整、素材可用、成片统一",
    poster: "",
    video: "",
    tone: "olive",
  },
  {
    id: "ai-batch-01",
    title: "模板验证与批量生产",
    category: "ai-batch",
    summary: "先用小批量样片验证模板、人物、服装和镜头规则，再进入规模化制作，降低批量返工和质量波动。",
    role: "模板设计 / 样片验证 / 批量生产 / 质量控制",
    metrics: "单批次生产能力：30–200 条",
    poster: "",
    video: "",
    tone: "cyan",
  },
  {
    id: "ai-batch-02",
    title: "多 SKU 稳定交付",
    category: "ai-batch",
    summary: "围绕不同 SKU 管理素材、任务与版本，让每条内容遵循统一标准，同时保留商品之间的差异化表达。",
    role: "素材管理 / 任务拆分 / 版本管理 / 质检迭代",
    metrics: "项目覆盖：9 个 SKU",
    poster: "",
    video: "",
    tone: "amber",
  },
  {
    id: "ai-batch-03",
    title: "资产沉淀与数据复盘",
    category: "ai-batch",
    summary: "对批量成片进行分层筛选和统一归档，并从重点内容中提取有效模板、镜头与制作经验，反哺下一轮生产。",
    role: "流程管理 / 成片筛选 / 资产归档 / 数据复盘",
    metrics: "累计资产：3,002 条视频 / 57.72 GB",
    poster: "",
    video: "",
    tone: "indigo",
  },
];
