import { existsSync, readFileSync, statSync } from "node:fs";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

for (const id of [
  "top",
  "capabilities",
  "featured-case",
  "works",
  "workflow",
  "about",
  "contact",
]) {
  assert.match(html, new RegExp(`id=["']${id}["']`));
}

assert.match(html, /从实拍到 AI，把视频生产做成稳定产能/);
assert.match(html, /styles\.css/);
assert.doesNotMatch(html, /hero-data\.css/);
assert.ok(!existsSync(new URL("../hero-data.css", import.meta.url)), "legacy inline hero CSS should be removed");
assert.ok(!existsSync(new URL("../assets/hero/hero-portal.webp", import.meta.url)), "legacy hero asset should be removed");
assert.match(html, /site-content\.js/);
assert.match(html, /script\.js/);
assert.match(html, /class=["'][^"']*button-secondary[^"']*["'][^>]*href=["']#works["'][^>]*>我的作品<\/a>/);

const filterMarkup = html.match(/<div class=["']work-filters["'][\s\S]*?<\/div>/)?.[0] || "";
const realShootIndex = filterMarkup.indexOf('data-filter="real-shoot"');
const recreationIndex = filterMarkup.indexOf('data-filter="ai-recreation"');
const batchIndex = filterMarkup.indexOf('data-filter="ai-batch"');
assert.ok(realShootIndex >= 0 && realShootIndex < recreationIndex && recreationIndex < batchIndex);
assert.match(filterMarkup, /class=["']is-active["'][^>]*data-filter=["']real-shoot["'][^>]*aria-pressed=["']true["']/);

const resumeRelativePath = "assets/resume/yang-hangjian-ai-video-resume-v2.pdf";
const resumePath = new URL(`../${resumeRelativePath}`, import.meta.url);
assert.ok(existsSync(resumePath), "verified V2 resume PDF should exist");
if (existsSync(resumePath)) {
  const resumeBytes = readFileSync(resumePath);
  assert.ok(resumeBytes.length > 200_000, "resume PDF should retain the verified source quality");
  assert.equal(resumeBytes.subarray(0, 4).toString("ascii"), "%PDF");
}
assert.equal((html.match(/data-resume-open/g) || []).length, 3);
assert.match(html, /id=["']resume-dialog["']/);
assert.match(html, /id=["']resume-preview["']/);
assert.match(html, /download=["']杨航健_AI视频项目负责人_简历_V2\.pdf["']/);
assert.match(html, new RegExp(resumeRelativePath.replaceAll("/", "\\/")));
assert.match(html, /class=["'][^"']*hero-resume-card[^"']*["']/);
assert.match(html, /AI 视频项目负责人 \+ 摄像师/);
assert.match(html, /四年累计完成 6,000\+ 条视频/);
assert.match(html, /2026 年 8 月起单人单月各类视频产出约 1,200 条/);
assert.match(html, /<strong>6,000\+<\/strong><span>四年累计视频内容<\/span>/);
assert.match(html, /<strong>1,200\+<\/strong><span>2026 年 8 月起单月产出<\/span>/);
assert.match(html, /class=["'][^"']*hero-resume-preview[^"']*["'][^>]*data-resume-open/);
assert.match(html, /class=["'][^"']*hero-resume-download[^"']*["'][^>]*download=["']杨航健_AI视频项目负责人_简历_V2\.pdf["']/);

const wechatRelativePath = "assets/contact/wechat-yang-hangjian.jpg";
const wechatPath = new URL(`../${wechatRelativePath}`, import.meta.url);
assert.ok(existsSync(wechatPath), "original WeChat QR image should exist");
assert.match(html, new RegExp(wechatRelativePath.replaceAll("/", "\\/")));
assert.match(html, /data-wechat-open/);
assert.match(html, /id=["']wechat-dialog["']/);
assert.match(html, /class=["'][^"']*wechat-dialog-close[^"']*["']/);
assert.match(html, /杭州｜AI 视频项目负责人 \+ 摄像师｜2027 年 1 月可到岗/);
assert.match(html, /href=["']tel:13777905189["']/);
assert.match(html, /137 7790 5189/);
assert.match(html, /杭州大昭电子商务有限公司/);
assert.match(html, /2026\.08—2026\.12/);
assert.match(html, /2022\.07—2026\.07/);
assert.match(html, /AI 视频项目负责人兼摄像师/);
assert.match(html, /数据来源：用户提供的年度季度销售 TOP 名单/);
assert.match(html, /更新时间：2026 年 12 月/);
assert.doesNotMatch(html, /mailto:/);
assert.match(html, /data-track=["']wechat_qr_open["']/);
assert.match(html, /data-track=["']resume_preview["']/);
assert.match(html, /data-track=["']resume_download["']/);
assert.match(html, /data-track=["']works_view["']/);

const ogPath = new URL("../assets/brand/og-cover.png", import.meta.url);
const faviconPath = new URL("../assets/brand/favicon.png", import.meta.url);
assert.ok(existsSync(ogPath), "social preview image should exist");
assert.ok(existsSync(faviconPath), "PNG favicon should exist");
assert.match(html, /property=["']og:image["'] content=["']https:\/\/yanghangjian\.top\/assets\/brand\/og-cover\.png["']/);
assert.match(html, /name=["']twitter:card["'] content=["']summary_large_image["']/);
assert.match(html, /name=["']twitter:image["'] content=["']https:\/\/yanghangjian\.top\/assets\/brand\/og-cover\.png["']/);
assert.match(html, /rel=["']icon["'][^>]*href=["']assets\/brand\/favicon\.png["']/);
assert.match(html, /type=["']application\/ld\+json["']/);
assert.match(html, /"@type"\s*:\s*"Person"/);
assert.match(html, /"name"\s*:\s*"杨航健"/);

const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
assert.match(css, /\.hero-resume-card/);
assert.match(css, /\.hero-resume-actions/);
assert.match(css, /assets\/hero\/hero-studio\.webp/);
const heroPath = new URL("../assets/hero/hero-studio.webp", import.meta.url);
assert.ok(existsSync(heroPath), "approved hero asset should exist");
if (existsSync(heroPath)) assert.ok(statSync(heroPath).size < 700_000);
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /@media\s*\(max-width:\s*820px\)/);
assert.match(css, /:focus-visible/);
assert.match(css, /\.career-timeline/);
assert.match(css, /\.contact-phone/);
assert.match(css, /\.data-provenance/);

const robots = readFileSync(new URL("../robots.txt", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
assert.match(robots, /Sitemap: https:\/\/yanghangjian\.top\/sitemap\.xml/);
assert.match(sitemap, /<loc>https:\/\/yanghangjian\.top\/<\/loc>/);
const cname = readFileSync(new URL("../CNAME", import.meta.url), "utf8").trim();
assert.equal(cname, "yanghangjian.top", "CNAME should keep the active custom domain");

const content = readFileSync(new URL("../site-content.js", import.meta.url), "utf8");
const script = readFileSync(new URL("../script.js", import.meta.url), "utf8");
assert.doesNotMatch(content, /assets\/works\/real-shoot\//);
assert.match(script, /let activeCategory = ["']real-shoot["']/);
assert.match(script, /renderWorks\(["']real-shoot["']\)/);
assert.match(content, /window\.PORTFOLIO_WORKS/);
assert.match(content, /window\.DOUYIN_METRICS/);
const sandbox = { window: {} };
vm.runInNewContext(content, sandbox);
const portfolioWorks = sandbox.window.PORTFOLIO_WORKS;
assert.equal(portfolioWorks.length, 26);
assert.equal(new Set(portfolioWorks.map((work) => work.id)).size, 26);
const recreationWorks = portfolioWorks.filter((work) => work.category === "ai-recreation");
assert.equal(recreationWorks.length, 5);
assert.deepEqual(Array.from(recreationWorks, (work) => work.id), [
  "ai-recreation-01",
  "ai-recreation-02",
  "ai-recreation-04",
  "ai-recreation-05",
  "ai-recreation-07",
]);
assert.ok(recreationWorks.every((work) => work.poster && work.video));
assert.ok(recreationWorks.every((work) => !work.metrics && !work.clicks && !work.salesAmount));
assert.equal(portfolioWorks.filter((work) => work.category === "real-shoot").length, 19);
const batchWorks = portfolioWorks.filter((work) => work.category === "ai-batch");
assert.equal(batchWorks.length, 2);
assert.deepEqual(Array.from(batchWorks, (work) => work.sku), ["C32E003", "D5ME004"]);
assert.equal(batchWorks[0].plays, 12512);
assert.equal(batchWorks[0].completionRate, "11.23%");
assert.equal(batchWorks[0].salesAmount, 2158.66);
assert.equal(batchWorks[1].salesCount, 5);
assert.ok(batchWorks.every((work) => work.poster && work.video));
assert.ok(batchWorks.every((work) => work.evidenceNote.includes("同款代表作品")));
const realShootWorks = portfolioWorks.filter((work) => work.category === "real-shoot");
const realShootMetrics = sandbox.window.REAL_SHOOT_METRICS;
assert.equal(realShootMetrics.length, 16);
assert.deepEqual(
  Array.from(realShootMetrics, (work) => [work.sku, work.quarter, work.rank, work.clicks, work.salesAmount]),
  [
    ["X53X042", "Q2", 4, 3033435, 417400.14],
    ["X64E005", "Q2", 5, 1664700, 399114.84],
    ["X59X004", "Q2", 7, 3540256, 365598.3],
    ["X63X008", "Q2", 8, 3011500, 347481.18],
    ["X64E011", "Q2", 11, 1836551, 275238.27],
    ["X55E011", "Q2", 14, 1685550, 255972.5],
    ["X51L016", "Q2", 16, 1502019, 239355.84],
    ["X55B003", "Q2", 17, 1617140, 235970.84],
    ["X53Z022", "Q2", 20, 1727705, 218804.55],
    ["X53X042", "Q3", 3, 1548807, 162645.06],
    ["X59X004", "Q3", 5, 1677918, 143078.68],
    ["C64Z019", "Q3", 10, 570731, 111879.56],
    ["X64E005", "Q3", 13, 637120, 110019.78],
    ["X53Z022", "Q3", 15, 905423, 107233.95],
    ["X51L016", "Q3", 19, 822010, 97641.32],
    ["X63X008", "Q3", 20, 1031096, 96950.98],
  ],
);
assert.equal(new Set(realShootMetrics.map((work) => work.sku)).size, 10);
assert.equal(realShootMetrics[0].clicks, 3033435);
assert.equal(realShootMetrics[0].salesAmount, 417400.14);
assert.equal(realShootMetrics[15].quarter, "Q3");
assert.ok(realShootMetrics.every((work) => work.sku && work.quarter && work.rank && work.clicks && work.salesAmount));
assert.ok(realShootWorks.every((work) => work.poster && work.video));
assert.deepEqual(
  Array.from(realShootWorks.slice(0, 16), (work) => `${work.sku}-${work.quarter}`),
  Array.from(realShootMetrics, (work) => `${work.sku}-${work.quarter}`),
);
assert.ok(realShootWorks.slice(0, 16).every((work) => work.clicks && work.salesAmount && work.metrics));
assert.ok(realShootWorks.slice(16).every((work) => !work.sku && !work.clicks && !work.salesAmount));
for (const work of batchWorks) {
  if (!work.poster || !work.video) continue;
  const posterPath = new URL(`../${work.poster}`, import.meta.url);
  const videoPath = new URL(`../${work.video}`, import.meta.url);
  assert.ok(existsSync(posterPath), `${work.id} poster should exist`);
  assert.ok(existsSync(videoPath), `${work.id} video should exist`);
  if (existsSync(posterPath)) {
    const posterSize = statSync(posterPath).size;
    assert.ok(posterSize > 0 && posterSize < 300_000, `${work.id} poster should be below 300 KB`);
  }
  if (existsSync(videoPath)) {
    const videoSize = statSync(videoPath).size;
    assert.ok(videoSize > 0 && videoSize < 25 * 1024 * 1024, `${work.id} video should be below 25 MB`);
    const probe = spawnSync("ffprobe", [
      "-v", "error",
      "-select_streams", "v:0",
      "-show_entries", "stream=codec_name,width",
      "-show_entries", "format=duration",
      "-of", "json",
      fileURLToPath(videoPath),
    ], { encoding: "utf8" });
    assert.equal(probe.status, 0, `${work.id} should be readable by ffprobe: ${probe.stderr}`);
    const metadata = JSON.parse(probe.stdout);
    assert.equal(metadata.streams?.[0]?.codec_name, "h264", `${work.id} should use H.264`);
    assert.ok(metadata.streams?.[0]?.width <= 720, `${work.id} should be no wider than 720 px`);
    assert.ok(Number(metadata.format?.duration) > 0, `${work.id} should have a positive duration`);
  }
}
for (const work of realShootWorks) {
  assert.ok(existsSync(new URL(`../${work.poster}`, import.meta.url)), `${work.id} poster should exist`);
  const videoPath = new URL(`../${work.video}`, import.meta.url);
  assert.ok(existsSync(videoPath), `${work.id} video should exist`);
  const probe = spawnSync("ffprobe", [
    "-v", "error",
    "-show_entries", "stream=codec_type,codec_name,pix_fmt,width,height",
    "-show_entries", "format=duration",
    "-of", "json",
    fileURLToPath(videoPath),
  ], { encoding: "utf8" });
  assert.equal(probe.status, 0, `${work.id} should be readable by ffprobe: ${probe.stderr}`);
  const metadata = JSON.parse(probe.stdout);
  const videoStream = metadata.streams?.find((stream) => stream.codec_type === "video");
  const audioStream = metadata.streams?.find((stream) => stream.codec_type === "audio");
  assert.equal(videoStream?.codec_name, "h264", `${work.id} should use H.264 for Android playback`);
  assert.equal(videoStream?.pix_fmt, "yuv420p", `${work.id} should use yuv420p`);
  assert.ok(videoStream?.width <= 1080 && videoStream?.height <= 1920, `${work.id} should be at most 1080x1920`);
  assert.equal(audioStream?.codec_name, "aac", `${work.id} should retain AAC audio`);
}
for (const work of recreationWorks) {
  const posterPath = new URL(`../${work.poster}`, import.meta.url);
  assert.ok(existsSync(posterPath), `${work.id} poster should exist`);
  assert.match(work.video, /^https:\/\/github\.com\/yhj28780-hash\/yhj28780-hash\.github\.io\/releases\/download\/portfolio-recreation-v2\/pair-\d{2}-recreation\.mp4$/);
}
const comparisons = sandbox.window.RECREATION_COMPARISONS;
assert.equal(comparisons.length, 3);
assert.deepEqual(Array.from(comparisons, (pair) => pair.id), ["compare-08", "compare-03", "compare-06"]);
for (const pair of comparisons) {
  assert.ok(existsSync(new URL(`../${pair.sourcePoster}`, import.meta.url)), `${pair.id} sourcePoster should exist`);
  assert.ok(existsSync(new URL(`../${pair.recreationPoster}`, import.meta.url)), `${pair.id} recreationPoster should exist`);
  assert.match(pair.sourceVideo, /releases\/download\/portfolio-recreation-v2\/pair-\d{2}-source\.mp4$/);
  assert.match(pair.recreationVideo, /releases\/download\/portfolio-recreation-v2\/pair-\d{2}-recreation\.mp4$/);
}
assert.match(html, /id=["']works-toggle["']/);
assert.match(html, /id=["']compare-grid["']/);
assert.match(html, /id=["']compare-dialog["']/);
assert.match(html, /id=["']real-shoot-proof["']/);
assert.match(html, /id=["']real-shoot-metrics-grid["']/);
assert.match(script, /const INITIAL_VISIBLE_WORKS = 6/);
assert.match(script, /expandedCategory/);
assert.match(script, /selectedWorks\.slice\(0, INITIAL_VISIBLE_WORKS\)/);
assert.match(script, /worksToggle\?\.addEventListener\(["']click["']/);
assert.match(css, /\.works-toggle/);
assert.match(script, /function renderWorks/);
assert.match(script, /function renderRealShootMetrics/);
assert.match(script, /function openWork/);
assert.match(script, /function openComparison/);
assert.match(script, /function switchComparison/);
assert.match(script, /function openWechatDialog/);
assert.match(script, /function closeWechatDialog/);
assert.match(script, /work-card--featured/);
assert.match(script, /work-proof/);
assert.match(css, /\.work-grid--batch/);
assert.match(css, /\.work-grid--real/);
assert.match(css, /\.wechat-qr-trigger/);
assert.match(css, /\.wechat-dialog/);
assert.match(css, /\.wechat-qr-trigger\s*\{[^}]*width:\s*160px/s);
assert.match(css, /\.wechat-qr-trigger img\s*\{[^}]*height:\s*auto/s);
assert.doesNotMatch(css, /\.wechat-qr-trigger img\s*\{[^}]*(?:aspect-ratio:\s*1\s*\/\s*1|object-fit:\s*cover)/s);
assert.match(css, /@media\s*\(max-width:\s*820px\)[\s\S]*\.wechat-qr-trigger\s*\{[^}]*width:\s*140px/s);
assert.match(script, /work\.platform/);
assert.match(script, /work\.publishedAt/);
assert.match(script, /work\.evidenceNote/);
assert.match(script, /preload\s*=\s*["']none["']/);
assert.match(script, /matchMedia\(["']\(prefers-reduced-motion: reduce\)["']\)/);
assert.match(script, /matchMedia\(["']\(max-width: 820px\)["']\)/);
assert.match(script, /mobileMenuMedia\.addEventListener\(["']change["']/);
assert.match(css, /hero-water, \.hero-particles \{ display: none; \}/);

for (const value of ["204,764", "8.58%", "6,411.66", "48.12%"] ) {
  assert.match(html, new RegExp(value.replace(".", "\\.")));
}
assert.doesNotMatch(html, /<b>22<\/b>成交人数/);
assert.doesNotMatch(html, /对应成交金额占比/);
assert.doesNotMatch(html, /<b>57\.72 GB<\/b>视频资产规模/);
assert.doesNotMatch(html, /<b>9 SKU<\/b>项目覆盖/);

assert.match(html, /杨航健｜AI 内容生产负责人/);
assert.match(html, /https:\/\/yanghangjian\.top\//);
assert.match(html, /AI 内容生产负责人 \/ 项目主管/);
assert.match(html, /可直接扫码添加微信，沟通岗位或内容项目/);
assert.match(html, /https:\/\/github\.com\/yhj28780-hash/);
assert.doesNotMatch(html, /待补充|占位/);
assert.doesNotMatch(content, /待补充|占位/);

const notFound = readFileSync(new URL("../404.html", import.meta.url), "utf8");
assert.match(notFound, /返回首页/);

assert.match(script, /function openResumePreview/);
assert.match(script, /function closeResumePreview/);
assert.match(script, /resumeDialog\.showModal\(\)/);
assert.match(script, /resume-preview-open/);
assert.match(script, /lastResumeTrigger\?\.focus\(\)/);
assert.match(script, /resumeDialog\?\.addEventListener\(["']click["']/);
assert.match(script, /resumeDialog\?\.addEventListener\(["']close["']/);

console.log("site smoke checks passed");
