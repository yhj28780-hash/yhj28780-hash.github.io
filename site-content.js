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

const RECREATION_MEDIA_BASE = "https://github.com/yhj28780-hash/yhj28780-hash.github.io/releases/download/portfolio-recreation-v2";
const RECREATION_MORE_IDS = [1, 2, 4, 5, 7];
const RECREATION_MORE_WORKS = RECREATION_MORE_IDS.map((number, index) => {
  const id = String(number).padStart(2, "0");
  return {
    id: `ai-recreation-${id}`,
    title: `AI 真人复刻｜作品 ${id}`,
    category: "ai-recreation",
    summary: "按编号确认的 AI 真人复刻成片。更多作品区只展示复刻结果，不加入原始视频，也不附加未经核验的业务数据。",
    role: "参考拆解 / AI 生成 / 成片筛选 / 质量复核",
    poster: `assets/works/ai-recreation/recreation-${id}.webp`,
    video: `${RECREATION_MEDIA_BASE}/pair-${id}-recreation.mp4`,
    tone: ["rose", "jade", "sand", "slate", "cyan"][index],
  };
});

window.PORTFOLIO_WORKS = [
  ...RECREATION_MORE_WORKS,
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

const REAL_SHOOT_METRICS = [
  { id: "real-shoot-metric-01", title: "X53X042 销售数据", sku: "X53X042", platform: "唯品会", quarter: "Q2", rank: 4, clicks: 3033435, salesAmount: 417400.14 },
  { id: "real-shoot-metric-02", title: "X64E005 销售数据", sku: "X64E005", platform: "唯品会", quarter: "Q2", rank: 5, clicks: 1664700, salesAmount: 399114.84 },
  { id: "real-shoot-metric-03", title: "X59X004 销售数据", sku: "X59X004", platform: "唯品会", quarter: "Q2", rank: 7, clicks: 3540256, salesAmount: 365598.3 },
  { id: "real-shoot-metric-04", title: "X63X008 销售数据", sku: "X63X008", platform: "唯品会", quarter: "Q2", rank: 8, clicks: 3011500, salesAmount: 347481.18 },
  { id: "real-shoot-metric-05", title: "X64E011 销售数据", sku: "X64E011", platform: "唯品会", quarter: "Q2", rank: 11, clicks: 1836551, salesAmount: 275238.27 },
  { id: "real-shoot-metric-06", title: "X55E011 销售数据", sku: "X55E011", platform: "唯品会", quarter: "Q2", rank: 14, clicks: 1685550, salesAmount: 255972.5 },
  { id: "real-shoot-metric-07", title: "X51L016 销售数据", sku: "X51L016", platform: "唯品会", quarter: "Q2", rank: 16, clicks: 1502019, salesAmount: 239355.84 },
  { id: "real-shoot-metric-08", title: "X55B003 销售数据", sku: "X55B003", platform: "唯品会", quarter: "Q2", rank: 17, clicks: 1617140, salesAmount: 235970.84 },
  { id: "real-shoot-metric-09", title: "X53Z022 销售数据", sku: "X53Z022", platform: "唯品会", quarter: "Q2", rank: 20, clicks: 1727705, salesAmount: 218804.55 },
  { id: "real-shoot-metric-10", title: "X53X042 销售数据", sku: "X53X042", platform: "唯品会", quarter: "Q3", rank: 3, clicks: 1548807, salesAmount: 162645.06 },
  { id: "real-shoot-metric-11", title: "X59X004 销售数据", sku: "X59X004", platform: "唯品会", quarter: "Q3", rank: 5, clicks: 1677918, salesAmount: 143078.68 },
  { id: "real-shoot-metric-12", title: "C64Z019 销售数据", sku: "C64Z019", platform: "唯品会", quarter: "Q3", rank: 10, clicks: 570731, salesAmount: 111879.56 },
  { id: "real-shoot-metric-13", title: "X64E005 销售数据", sku: "X64E005", platform: "唯品会", quarter: "Q3", rank: 13, clicks: 637120, salesAmount: 110019.78 },
  { id: "real-shoot-metric-14", title: "X53Z022 销售数据", sku: "X53Z022", platform: "唯品会", quarter: "Q3", rank: 15, clicks: 905423, salesAmount: 107233.95 },
  { id: "real-shoot-metric-15", title: "X51L016 销售数据", sku: "X51L016", platform: "唯品会", quarter: "Q3", rank: 19, clicks: 822010, salesAmount: 97641.32 },
  { id: "real-shoot-metric-16", title: "X63X008 销售数据", sku: "X63X008", platform: "唯品会", quarter: "Q3", rank: 20, clicks: 1031096, salesAmount: 96950.98 },
];

window.REAL_SHOOT_METRICS = REAL_SHOOT_METRICS;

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
  ...window.PORTFOLIO_WORKS,
  ...REAL_SHOOT_GALLERY,
];

window.RECREATION_COMPARISONS = [8, 3, 6].map((number) => {
  const id = String(number).padStart(2, "0");
  return {
    id: `compare-${id}`,
    title: `真人复刻精准对比｜第 ${id} 组`,
    sourceVideo: `${RECREATION_MEDIA_BASE}/pair-${id}-source.mp4`,
    sourcePoster: `assets/works/ai-recreation/source-${id}.webp`,
    recreationVideo: `${RECREATION_MEDIA_BASE}/pair-${id}-recreation.mp4`,
    recreationPoster: `assets/works/ai-recreation/recreation-${id}.webp`,
  };
});
