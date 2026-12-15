/*
 * 后续内容更新入口：
 * 1. DOUYIN_METRICS：接入经过确认的 AI 真人复刻抖音数据。
 * 2. AI 真人复刻与真人实拍的 poster / video：替换为最终入选作品。
 * 3. AI 批量作品只上线经过人工确认确为 AI 视频的案例。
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
    title: "AI 真人复刻｜作品 01",
    category: "ai-recreation",
    summary: "真人感人物、服装与镜头关系复刻成片。此区域只展示作品，不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: "assets/works/ai-recreation/recreation-01.webp",
    video: "assets/works/ai-recreation/recreation-01.mp4",
    tone: "rose",
  },
  {
    id: "ai-recreation-02",
    title: "AI 真人复刻｜作品 02",
    category: "ai-recreation",
    summary: "真人感人物、服装与镜头关系复刻成片。此区域只展示作品，不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: "assets/works/ai-recreation/recreation-02.webp",
    video: "assets/works/ai-recreation/recreation-02.mp4",
    tone: "jade",
  },
  {
    id: "ai-recreation-03",
    title: "AI 真人复刻｜作品 03",
    category: "ai-recreation",
    summary: "城市街景动作与镜头节奏复刻成片。此区域只展示作品，不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: "assets/works/ai-recreation/recreation-03.webp",
    video: "assets/works/ai-recreation/recreation-03.mp4",
    tone: "gold",
  },
  {
    id: "ai-recreation-04", title: "AI 真人复刻｜作品 04", category: "ai-recreation",
    summary: "真人感人物动作与服装展示复刻成片。此区域只展示作品，不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: "assets/works/ai-recreation/recreation-04.webp", video: "assets/works/ai-recreation/recreation-04.mp4", tone: "sand",
  },
  {
    id: "ai-recreation-05", title: "AI 真人复刻｜作品 05", category: "ai-recreation",
    summary: "真人感人物动作与服装展示复刻成片。此区域只展示作品，不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: "assets/works/ai-recreation/recreation-05.webp", video: "assets/works/ai-recreation/recreation-05.mp4", tone: "slate",
  },
  {
    id: "ai-recreation-06", title: "AI 真人复刻｜作品 06", category: "ai-recreation",
    summary: "真人感人物动作与服装展示复刻成片。此区域只展示作品，不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: "assets/works/ai-recreation/recreation-06.webp", video: "assets/works/ai-recreation/recreation-06.mp4", tone: "olive",
  },
  {
    id: "ai-recreation-07", title: "AI 真人复刻｜作品 07", category: "ai-recreation",
    summary: "人物表演、场景与动作节奏复刻成片。此区域只展示作品，不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: "assets/works/ai-recreation/recreation-07.webp", video: "assets/works/ai-recreation/recreation-07.mp4", tone: "cyan",
  },
  {
    id: "ai-recreation-08", title: "AI 真人复刻｜作品 08", category: "ai-recreation",
    summary: "真人感人物动作与服装展示复刻成片。此区域只展示作品，不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: "assets/works/ai-recreation/recreation-08.webp", video: "assets/works/ai-recreation/recreation-08.mp4", tone: "amber",
  },
  {
    id: "ai-recreation-09", title: "AI 真人复刻｜作品 09", category: "ai-recreation",
    summary: "真人感人物动作与服装展示复刻成片。此区域只展示作品，不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: "assets/works/ai-recreation/recreation-09.webp", video: "assets/works/ai-recreation/recreation-09.mp4", tone: "indigo",
  },
  {
    id: "ai-recreation-10", title: "AI 真人复刻｜作品 10", category: "ai-recreation",
    summary: "真人感人物动作与服装展示复刻成片。此区域只展示作品，不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: "assets/works/ai-recreation/recreation-10.webp", video: "assets/works/ai-recreation/recreation-10.mp4", tone: "rose",
  },
  {
    id: "ai-recreation-11", title: "AI 真人复刻｜作品 11", category: "ai-recreation",
    summary: "咖啡店外场景、人物动作与镜头关系复刻成片。此区域只展示作品，不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: "assets/works/ai-recreation/recreation-11.webp", video: "assets/works/ai-recreation/recreation-11.mp4", tone: "jade",
  },
  {
    id: "real-shoot-01", title: "轻休闲连衣裙实拍｜X53X042", category: "real-shoot",
    summary: "极简风假两件 T 恤裙生活方式实拍，保留商品识别度与自然氛围。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "3,033,435 点击 · ¥417,400.14 销售额",
    sku: "X53X042", platform: "唯品会", quarter: "Q2", rank: 4, clicks: 3033435, salesAmount: 417400.14,
    resultTag: "Q2 销售 TOP 4", evidenceNote: "抽帧核验：真人女装生活方式/户外展示，未见对镜讲解。",
    poster: "assets/works/real-shoot/x53x042.webp", video: "assets/works/real-shoot/x53x042.mp4", tone: "jade",
  },
  {
    id: "real-shoot-02", title: "亚麻通勤套装实拍｜X64E005", category: "real-shoot",
    summary: "蓝韵亚麻衬衫与阔腿裤套装生活方式实拍，突出面料与整体搭配。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "1,664,700 点击 · ¥399,114.84 销售额",
    sku: "X64E005", platform: "唯品会", quarter: "Q2", rank: 5, clicks: 1664700, salesAmount: 399114.84,
    resultTag: "Q2 销售 TOP 5", evidenceNote: "抽帧核验：真人女装生活方式/户外展示，未见对镜讲解。",
    poster: "assets/works/real-shoot/x64e005.webp", video: "assets/works/real-shoot/x64e005.mp4", tone: "slate",
  },
  {
    id: "real-shoot-03", title: "Polo 针织上衣实拍｜X59X004", category: "real-shoot",
    summary: "甜美 Polo 领针织上衣生活方式实拍，突出减龄气质与穿搭状态。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "3,540,256 点击 · ¥365,598.30 销售额",
    sku: "X59X004", platform: "唯品会", quarter: "Q2", rank: 7, clicks: 3540256, salesAmount: 365598.30,
    resultTag: "Q2 销售 TOP 7", evidenceNote: "抽帧核验：真人女装生活方式/户外展示，未见对镜讲解。",
    poster: "assets/works/real-shoot/x59x004.webp", video: "assets/works/real-shoot/x59x004.mp4", tone: "rose",
  },
  {
    id: "real-shoot-04", title: "法式系带连衣裙实拍｜X63X008", category: "real-shoot",
    summary: "法式复古纯色系带连衣裙实拍，以户外场景呈现版型与行走状态。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "3,011,500 点击 · ¥347,481.18 销售额",
    sku: "X63X008", platform: "唯品会", quarter: "Q2", rank: 8, clicks: 3011500, salesAmount: 347481.18,
    resultTag: "Q2 销售 TOP 8", evidenceNote: "抽帧核验：真人女装生活方式/户外展示，未见对镜讲解。",
    poster: "assets/works/real-shoot/x63x008.webp", video: "assets/works/real-shoot/x63x008.mp4", tone: "gold",
  },
  {
    id: "real-shoot-05", title: "新中式套装实拍｜X64E011", category: "real-shoot",
    summary: "旗袍绣花上衣与缎面鱼尾裙套装实拍，突出东方氛围与材质质感。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "1,836,551 点击 · ¥275,238.27 销售额",
    sku: "X64E011", platform: "唯品会", quarter: "Q2", rank: 11, clicks: 1836551, salesAmount: 275238.27,
    resultTag: "Q2 销售 TOP 11", evidenceNote: "抽帧核验：真人女装生活方式/户外展示，未见对镜讲解。",
    poster: "assets/works/real-shoot/x64e011.webp", video: "assets/works/real-shoot/x64e011.mp4", tone: "indigo",
  },
  {
    id: "real-shoot-06", title: "碎花外套实拍｜X55E011", category: "real-shoot",
    summary: "莫奈花园碎花外套实拍，以轻松户外氛围呈现配色与宽松版型。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "1,685,550 点击 · ¥255,972.50 销售额",
    sku: "X55E011", platform: "唯品会", quarter: "Q2", rank: 14, clicks: 1685550, salesAmount: 255972.50,
    resultTag: "Q2 销售 TOP 14", evidenceNote: "抽帧核验：真人女装生活方式/户外展示，未见对镜讲解。",
    poster: "assets/works/real-shoot/x55e011.webp", video: "assets/works/real-shoot/x55e011.mp4", tone: "cyan",
  },
  {
    id: "real-shoot-07", title: "绣花衬衫实拍｜X51L016", category: "real-shoot",
    summary: "重工绣花收腰衬衫实拍，兼顾细节展示、人物状态与画面节奏。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "1,502,019 点击 · ¥239,355.84 销售额",
    sku: "X51L016", platform: "唯品会", quarter: "Q2", rank: 16, clicks: 1502019, salesAmount: 239355.84,
    resultTag: "Q2 销售 TOP 16", evidenceNote: "抽帧核验：真人女装生活方式/户外展示，未见对镜讲解。",
    poster: "assets/works/real-shoot/x51l016.webp", video: "assets/works/real-shoot/x51l016.mp4", tone: "amber",
  },
  {
    id: "real-shoot-08", title: "轻薄户外外套实拍｜X55B003", category: "real-shoot",
    summary: "轻薄短款遮阳外套实拍，以户外生活方式呈现廓形与大口袋设计。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "1,617,140 点击 · ¥235,970.84 销售额",
    sku: "X55B003", platform: "唯品会", quarter: "Q2", rank: 17, clicks: 1617140, salesAmount: 235970.84,
    resultTag: "Q2 销售 TOP 17", evidenceNote: "抽帧核验：真人女装生活方式/户外展示，未见对镜讲解。",
    poster: "assets/works/real-shoot/x55b003.webp", video: "assets/works/real-shoot/x55b003.mp4", tone: "olive",
  },
  {
    id: "real-shoot-09", title: "赫本风小黑裙实拍｜X53Z022", category: "real-shoot",
    summary: "法式小黑裙氛围实拍，突出珍珠点缀、裙装轮廓与优雅人物状态。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "1,727,705 点击 · ¥218,804.55 销售额",
    sku: "X53Z022", platform: "唯品会", quarter: "Q2", rank: 20, clicks: 1727705, salesAmount: 218804.55,
    resultTag: "Q2 销售 TOP 20", evidenceNote: "抽帧核验：真人女装生活方式/户外展示，未见对镜讲解。",
    poster: "assets/works/real-shoot/x53z022.webp", video: "assets/works/real-shoot/x53z022.mp4", tone: "sand",
  },
  {
    id: "real-shoot-10", title: "轻休闲连衣裙实拍｜X53X042", category: "real-shoot",
    summary: "同款作品在 Q3 的销售表现，保留季度原始排名粒度。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "1,548,807 点击 · ¥162,645.06 销售额",
    sku: "X53X042", platform: "唯品会", quarter: "Q3", rank: 3, clicks: 1548807, salesAmount: 162645.06,
    resultTag: "Q3 销售 TOP 3", evidenceNote: "同款不同季度数据独立展示；视频为对应款号合格实拍。",
    poster: "assets/works/real-shoot/x53x042.webp", video: "assets/works/real-shoot/x53x042.mp4", tone: "jade",
  },
  {
    id: "real-shoot-11", title: "Polo 针织上衣实拍｜X59X004", category: "real-shoot",
    summary: "同款作品在 Q3 的销售表现，保留季度原始排名粒度。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "1,677,918 点击 · ¥143,078.68 销售额",
    sku: "X59X004", platform: "唯品会", quarter: "Q3", rank: 5, clicks: 1677918, salesAmount: 143078.68,
    resultTag: "Q3 销售 TOP 5", evidenceNote: "同款不同季度数据独立展示；视频为对应款号合格实拍。",
    poster: "assets/works/real-shoot/x59x004.webp", video: "assets/works/real-shoot/x59x004.mp4", tone: "rose",
  },
  {
    id: "real-shoot-12", title: "运动休闲三件套实拍｜C64Z019", category: "real-shoot",
    summary: "多巴胺运动休闲三件套生活方式实拍，突出成套穿搭与动态展示。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "570,731 点击 · ¥111,879.56 销售额",
    sku: "C64Z019", platform: "唯品会", quarter: "Q3", rank: 10, clicks: 570731, salesAmount: 111879.56,
    resultTag: "Q3 销售 TOP 10", evidenceNote: "抽帧核验：真人女装生活方式/户外展示，未见对镜讲解。",
    poster: "assets/works/real-shoot/c64z019.webp", video: "assets/works/real-shoot/c64z019.mp4", tone: "cyan",
  },
  {
    id: "real-shoot-13", title: "亚麻通勤套装实拍｜X64E005", category: "real-shoot",
    summary: "同款作品在 Q3 的销售表现，保留季度原始排名粒度。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "637,120 点击 · ¥110,019.78 销售额",
    sku: "X64E005", platform: "唯品会", quarter: "Q3", rank: 13, clicks: 637120, salesAmount: 110019.78,
    resultTag: "Q3 销售 TOP 13", evidenceNote: "同款不同季度数据独立展示；视频为对应款号合格实拍。",
    poster: "assets/works/real-shoot/x64e005.webp", video: "assets/works/real-shoot/x64e005.mp4", tone: "slate",
  },
  {
    id: "real-shoot-14", title: "赫本风小黑裙实拍｜X53Z022", category: "real-shoot",
    summary: "同款作品在 Q3 的销售表现，保留季度原始排名粒度。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "905,423 点击 · ¥107,233.95 销售额",
    sku: "X53Z022", platform: "唯品会", quarter: "Q3", rank: 15, clicks: 905423, salesAmount: 107233.95,
    resultTag: "Q3 销售 TOP 15", evidenceNote: "同款不同季度数据独立展示；视频为对应款号合格实拍。",
    poster: "assets/works/real-shoot/x53z022.webp", video: "assets/works/real-shoot/x53z022.mp4", tone: "sand",
  },
  {
    id: "real-shoot-15", title: "绣花衬衫实拍｜X51L016", category: "real-shoot",
    summary: "同款作品在 Q3 的销售表现，保留季度原始排名粒度。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "822,010 点击 · ¥97,641.32 销售额",
    sku: "X51L016", platform: "唯品会", quarter: "Q3", rank: 19, clicks: 822010, salesAmount: 97641.32,
    resultTag: "Q3 销售 TOP 19", evidenceNote: "同款不同季度数据独立展示；视频为对应款号合格实拍。",
    poster: "assets/works/real-shoot/x51l016.webp", video: "assets/works/real-shoot/x51l016.mp4", tone: "amber",
  },
  {
    id: "real-shoot-16", title: "法式系带连衣裙实拍｜X63X008", category: "real-shoot",
    summary: "同款作品在 Q3 的销售表现，保留季度原始排名粒度。",
    role: "真人实拍 / 氛围场景 / 非口播成片", metrics: "1,031,096 点击 · ¥96,950.98 销售额",
    sku: "X63X008", platform: "唯品会", quarter: "Q3", rank: 20, clicks: 1031096, salesAmount: 96950.98,
    resultTag: "Q3 销售 TOP 20", evidenceNote: "同款不同季度数据独立展示；视频为对应款号合格实拍。",
    poster: "assets/works/real-shoot/x63x008.webp", video: "assets/works/real-shoot/x63x008.mp4", tone: "gold",
  },
  {
    id: "ai-batch-01",
    title: "强成交代表｜C32E003",
    category: "ai-batch",
    summary: "同款代表视频展示：秋季外套。",
    role: "需求拆解 / 模板验证 / 批量生产 / 质量复核",
    metrics: "12,512 次播放 · 完播率 11.23% · 7 位成交 · ¥2,158.66",
    sku: "C32E003",
    platform: "天猫",
    publishedAt: "2026-09-19",
    plays: 12512,
    completionRate: "11.23%",
    salesCount: 7,
    salesAmount: 2158.66,
    resultTag: "强成交",
    evidenceNote: "数据归属于对应款号案例；当前播放视频为同款代表作品。",
    poster: "assets/works/ai-batch/04-c32e003.webp",
    video: "assets/works/ai-batch/04-c32e003.mp4",
    tone: "gold",
  },
  {
    id: "ai-batch-02",
    title: "成交代表｜D5ME004",
    category: "ai-batch",
    summary: "同款代表视频展示：翻领棉服外套。",
    role: "需求拆解 / 模板验证 / 批量生产 / 质量复核",
    metrics: "10,810 次播放 · 完播率 3.31% · 5 位成交 · ¥1,226.00",
    sku: "D5ME004",
    platform: "淘宝",
    publishedAt: "2026-10-16",
    plays: 10810,
    completionRate: "3.31%",
    salesCount: 5,
    salesAmount: 1226,
    resultTag: "成交转化",
    evidenceNote: "数据归属于对应款号案例；当前播放视频为同款代表作品。",
    poster: "assets/works/ai-batch/05-d5me004-oct.webp",
    video: "assets/works/ai-batch/05-d5me004-oct.mp4",
    tone: "rose",
  },
];

window.REAL_SHOOT_METRICS = window.PORTFOLIO_WORKS
  .filter((work) => work.category === "real-shoot")
  .map((work) => ({
    id: work.id,
    title: work.title,
    sku: work.sku,
    platform: work.platform,
    quarter: work.quarter,
    rank: work.rank,
    clicks: work.clicks,
    salesAmount: work.salesAmount,
  }));

const REAL_SHOOT_GALLERY_FILES = [
  "X69X014", "Q64Z002", "Q65E004", "Q65Z002",
  "C61Z041", "C65J013", "C65Z008", "Q61J007", "X61Z034", "X61Z035", "X63J023",
  "X63J047", "X63Z039", "X64E001", "X64E050", "X64X002", "X64Y035", "X64Z049", "X64Z076",
];

const REAL_SHOOT_GALLERY = REAL_SHOOT_GALLERY_FILES.map((fileSku, index) => {
  const metric = window.REAL_SHOOT_METRICS[index];
  const sequence = String(index + 1).padStart(2, "0");
  const publicSku = metric?.sku || null;
  const quarter = metric?.quarter || null;

  return {
    id: `real-shoot-gallery-${sequence}`,
    title: metric
      ? `真人实拍｜${publicSku} · ${quarter}`
      : `真人实拍｜补充作品 ${String(index - window.REAL_SHOOT_METRICS.length + 1).padStart(2, "0")}`,
    category: "real-shoot",
    summary: metric
      ? `第 ${sequence} 组数据对应的视频展示；使用新实拍成片替换画面，对外保留原数据款号与季度标识。`
      : "补充真人实拍成片，不绑定季度数据，也不显示素材文件名。",
    role: "真人实拍 / 成片筛选 / 作品交付",
    sku: publicSku,
    quarter,
    rank: metric?.rank,
    clicks: metric?.clicks,
    salesAmount: metric?.salesAmount,
    metrics: metric
      ? `${Number(metric.clicks).toLocaleString("zh-CN")} 点击 · ¥${Number(metric.salesAmount).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} 销售额`
      : null,
    resultTag: metric ? `${quarter} 销售 TOP ${metric.rank}` : "补充作品",
    poster: `assets/works/real-shoot-gallery/${fileSku.toLowerCase()}.webp`,
    video: `assets/works/real-shoot-gallery/${fileSku.toLowerCase()}.mp4`,
    tone: ["rose", "jade", "gold", "sand", "slate", "olive", "cyan", "amber", "indigo"][index % 9],
  };
});

window.PORTFOLIO_WORKS = [
  ...window.PORTFOLIO_WORKS.filter((work) => work.category !== "real-shoot"),
  ...REAL_SHOOT_GALLERY,
];

window.RECREATION_COMPARISONS = [
  {
    id: "compare-01",
    title: "城市街景复刻对比",
    sourceVideo: "assets/works/ai-recreation/source-01.mp4",
    sourcePoster: "assets/works/ai-recreation/source-01.webp",
    recreationVideo: "assets/works/ai-recreation/recreation-03.mp4",
    recreationPoster: "assets/works/ai-recreation/recreation-03.webp",
  },
  {
    id: "compare-02",
    title: "人物动作复刻对比",
    sourceVideo: "assets/works/ai-recreation/source-02.mp4",
    sourcePoster: "assets/works/ai-recreation/source-02.webp",
    recreationVideo: "assets/works/ai-recreation/recreation-07.mp4",
    recreationPoster: "assets/works/ai-recreation/recreation-07.webp",
  },
  {
    id: "compare-03",
    title: "咖啡店外场景复刻对比",
    sourceVideo: "assets/works/ai-recreation/source-03.mp4",
    sourcePoster: "assets/works/ai-recreation/source-03.webp",
    recreationVideo: "assets/works/ai-recreation/recreation-11.mp4",
    recreationPoster: "assets/works/ai-recreation/recreation-11.webp",
  },
];
