# Portfolio Trust Enhancements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a concise employment timeline, a callable phone contact, verified data provenance, and basic search-engine files without changing any existing portfolio media or business data.

**Architecture:** Keep the existing static-site structure. Add semantic HTML to `index.html`, presentation-only responsive rules to `styles.css`, and extend the current Node smoke test so the new public facts and files are protected against regression.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node.js `assert`, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-15-portfolio-trust-enhancements-design.md`

## Global Constraints

- Do not modify video files, poster files, work ordering, SKU values, exposure UV values, sales amounts, or the 16 verified quarterly records.
- Preserve the current WeChat QR dimensions, aspect ratio, and enlargement dialog.
- Use `13777905189` as the only phone target and display it as `137 7790 5189`.
- Keep the current GitHub Pages URL and do not create `CNAME` before a personal domain is purchased.
- Do not add analytics, email, an unverified text WeChat ID, or a new personal portrait.

---

### Task 1: Protect the new public facts with smoke tests

**Files:**
- Modify: `tests/site-smoke.mjs`

**Interfaces:**
- Consumes: `index.html`, `styles.css`, `robots.txt`, and `sitemap.xml` as UTF-8 text.
- Produces: assertions that lock the employment timeline, phone link, data note, responsive styles, and search files.

- [ ] **Step 1: Replace the old no-phone assertion and add failing content assertions**

Add these assertions near the existing WeChat/contact checks:

```js
assert.match(html, /href=["']tel:13777905189["']/);
assert.match(html, /137 7790 5189/);
assert.match(html, /杭州大昭电子商务有限公司/);
assert.match(html, /2026\.08—2026\.12/);
assert.match(html, /2022\.07—2026\.07/);
assert.match(html, /AI 视频项目负责人兼摄像师/);
assert.match(html, /数据来源：用户提供的年度季度销售 TOP 名单/);
assert.match(html, /更新时间：2026 年 12 月/);
assert.doesNotMatch(html, /mailto:/);
```

Remove the obsolete assertion that rejects every `tel:` link.

- [ ] **Step 2: Add failing CSS and search-file assertions**

Add these imports and checks:

```js
const robots = readFileSync(new URL("../robots.txt", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");

assert.match(css, /\.career-timeline/);
assert.match(css, /\.contact-phone/);
assert.match(css, /\.data-provenance/);
assert.match(robots, /Sitemap: https:\/\/yhj28780-hash\.github\.io\/sitemap\.xml/);
assert.match(sitemap, /<loc>https:\/\/yhj28780-hash\.github\.io\/<\/loc>/);
assert.ok(!existsSync(new URL("../CNAME", import.meta.url)), "CNAME must wait for the purchased domain");
```

- [ ] **Step 3: Run the test and verify the new assertions fail**

Run: `npm test`

Expected: FAIL because the timeline, phone link, data note, CSS selectors, `robots.txt`, and `sitemap.xml` do not yet exist.

- [ ] **Step 4: Commit the failing test contract**

```bash
git add tests/site-smoke.mjs
git commit -m "test: define portfolio trust enhancements"
```

---

### Task 2: Add the work timeline, phone contact, and data provenance

**Files:**
- Modify: `index.html:170-230`
- Modify: `styles.css:384-505`
- Modify: `styles.css:592-670`

**Interfaces:**
- Consumes: the verified resume facts and existing `#about`, `#real-shoot-proof`, and `#contact` sections.
- Produces: `.career-timeline`, `.data-provenance`, and `.contact-phone` blocks with responsive behavior.

- [ ] **Step 1: Add the data provenance note without changing the metrics container**

Immediately after `<div id="real-shoot-metrics-grid" class="real-shoot-metrics-grid"></div>`, add:

```html
<p class="data-provenance">
  <strong>数据口径</strong>
  数据来源：用户提供的年度季度销售 TOP 名单；曝光 UV 在本页作为点击量展示。款号、季度排名、曝光 UV 与销售额均按原始记录保留，页面仅进行版式整理与必要脱敏。更新时间：2026 年 12 月。
</p>
```

- [ ] **Step 2: Add the two-stage employment timeline inside the About section**

After the existing capability articles in `.experience-list`, add:

```html
<section class="career-timeline" aria-labelledby="career-title">
  <div class="career-heading">
    <p class="eyebrow">CAREER / ROLE GROWTH</p>
    <h3 id="career-title">同一家公司内，从摄像执行到 AI 视频项目负责人</h3>
    <p>杭州大昭电子商务有限公司｜女装电商 · 视觉内容生产</p>
  </div>
  <div class="career-steps">
    <article>
      <time datetime="2026-08">2026.08—2026.12</time>
      <h4>AI 视频项目负责人兼摄像师</h4>
      <p>单人负责抖音、电商主图与 AI 视频的思路构建、制作、剪辑、质检和交付，覆盖全品类女装；搭建需求拆解、素材组织、批量生产、质量验收与数据复盘流程。2026 年 8 月中旬起，单人月均完成约 1,200 条各类视频。</p>
    </article>
    <article>
      <time datetime="2022-07">2022.07—2026.07</time>
      <h4>摄像师</h4>
      <p>负责商业详情页、产品平铺与细节、女装外景及抖音剧情视频的拍摄和剪辑；使用相机与手机完成不同场景拍摄，根据服装特点调整景别、动作、节奏与展示重点，历史工作阶段平均每月完成约 12 场外拍。</p>
    </article>
  </div>
</section>
```

- [ ] **Step 3: Add the phone fallback to the contact card**

Place this link between the status line and GitHub link:

```html
<a class="contact-phone" href="tel:13777905189" data-track="phone_call">
  <span>电话 / 同号联系</span>
  <strong>137 7790 5189</strong>
</a>
```

- [ ] **Step 4: Add desktop and mobile styles**

Add selectors for `.data-provenance`, `.career-timeline`, `.career-heading`, `.career-steps`, and `.contact-phone`. Use the existing ink, mint, border, and muted color variables. At `max-width: 820px`, make `.career-steps` a single column and keep the phone target at least 44 pixels high.

- [ ] **Step 5: Run the smoke test**

Run: `npm test`

Expected: FAIL only for missing `robots.txt` and `sitemap.xml`; all HTML and CSS assertions pass.

- [ ] **Step 6: Commit the page enhancement**

```bash
git add index.html styles.css
git commit -m "feat: add career and direct contact details"
```

---

### Task 3: Add search-engine discovery files

**Files:**
- Create: `robots.txt`
- Create: `sitemap.xml`

**Interfaces:**
- Consumes: current canonical URL `https://yhj28780-hash.github.io/`.
- Produces: crawler policy and a one-page XML sitemap.

- [ ] **Step 1: Create `robots.txt`**

```text
User-agent: *
Allow: /

Sitemap: https://yhj28780-hash.github.io/sitemap.xml
```

- [ ] **Step 2: Create `sitemap.xml`**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yhj28780-hash.github.io/</loc>
    <lastmod>2026-12-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

- [ ] **Step 3: Run the complete smoke test**

Run: `npm test`

Expected: PASS with all existing media/data assertions and all new trust-enhancement assertions.

- [ ] **Step 4: Commit the search configuration and tests**

```bash
git add robots.txt sitemap.xml tests/site-smoke.mjs
git commit -m "feat: add portfolio search discovery files"
```

---

### Task 4: Validate the finished site before publishing

**Files:**
- Verify: `index.html`
- Verify: `styles.css`
- Verify: `robots.txt`
- Verify: `sitemap.xml`
- Verify: `tests/site-smoke.mjs`

**Interfaces:**
- Consumes: the complete static site.
- Produces: a verified release candidate with no changed portfolio data or broken public interactions.

- [ ] **Step 1: Run regression checks**

Run: `npm test`

Expected: PASS.

- [ ] **Step 2: Verify the protected quarterly dataset remains byte-for-byte unchanged in `site-content.js`**

Run:

```powershell
git diff 8f5bcd6 -- site-content.js assets/works assets/comparisons assets/contact
```

Expected: no output.

- [ ] **Step 3: Serve the site locally and test desktop and mobile layouts**

Run: `npm run serve`

Verify at desktop and mobile widths:

- career timeline is readable and does not overflow;
- `tel:13777905189` is present and unique;
- QR preview remains compact and its dialog still opens and closes;
- resume preview/download, work filters, comparison dialog, and navigation still work;
- no horizontal overflow or same-origin asset failures occur.

- [ ] **Step 4: Publish the verified commits to GitHub Pages**

Push or publish the current branch content to `main` using the established repository workflow, then wait for the GitHub Pages deployment to complete successfully.

- [ ] **Step 5: Verify the public URL**

Confirm `https://yhj28780-hash.github.io/`, `/robots.txt`, and `/sitemap.xml` load successfully and that the public phone, timeline, provenance note, QR, and resume behaviors match the local release candidate.

