import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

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
assert.match(html, /hero-data\.css/);
assert.match(html, /site-content\.js/);
assert.match(html, /script\.js/);

const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const heroData = readFileSync(new URL("../hero-data.css", import.meta.url), "utf8");
assert.match(css, /var\(--hero-image\)/);
assert.match(heroData, /data:image\/webp;base64,/);
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /@media\s*\(max-width:\s*820px\)/);
assert.match(css, /:focus-visible/);

const content = readFileSync(new URL("../site-content.js", import.meta.url), "utf8");
const script = readFileSync(new URL("../script.js", import.meta.url), "utf8");
assert.match(content, /window\.PORTFOLIO_WORKS/);
assert.match(content, /window\.DOUYIN_METRICS/);
for (const category of ["ai-recreation", "real-shoot", "ai-batch"]) {
  assert.match(content, new RegExp(category));
}
assert.match(script, /function renderWorks/);
assert.match(script, /function openWork/);
assert.match(script, /preload\s*=\s*["']none["']/);
assert.match(script, /matchMedia\(["']\(prefers-reduced-motion: reduce\)["']\)/);
assert.match(script, /matchMedia\(["']\(max-width: 820px\)["']\)/);
assert.match(script, /mobileMenuMedia\.addEventListener\(["']change["']/);
assert.match(css, /hero-water, \.hero-particles \{ display: none; \}/);

assert.match(html, /杨航健｜AI 内容生产负责人/);
assert.match(html, /https:\/\/yhj28780-hash\.github\.io\//);
assert.match(html, /AI 内容生产负责人 \/ 项目主管/);
assert.match(html, /通过招聘平台收到本页面，可直接在原会话联系我/);
assert.match(html, /https:\/\/github\.com\/yhj28780-hash/);
assert.doesNotMatch(html, /待补充|占位/);
assert.doesNotMatch(content, /待补充|占位/);

const notFound = readFileSync(new URL("../404.html", import.meta.url), "utf8");
assert.match(notFound, /返回首页/);

console.log("site smoke checks passed");
