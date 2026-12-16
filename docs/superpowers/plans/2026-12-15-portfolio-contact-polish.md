# Portfolio Contact Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a privacy-safe WeChat contact path, professional share metadata and branding, and remove stale hidden media references without changing verified portfolio data or displayed videos.

**Architecture:** Preserve the existing static HTML/CSS/JavaScript site and GitHub Pages deployment. Add one accessible native `dialog` for QR enlargement, keep verified real-shoot metrics in a standalone data array, and add static social/brand assets plus metadata in `index.html`.

**Tech Stack:** HTML5, CSS, vanilla JavaScript, Node.js smoke tests, Playwright/Edge for responsive QA, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-15-portfolio-contact-polish-design.md`

## Global Constraints

- Start implementation from the latest fetched `origin/main`, not the dirty legacy working tree; use an isolated `codex/contact-polish` worktree.
- Preserve every verified SKU, quarter, rank, exposure UV/click count, sales amount, displayed video URL, and portfolio ordering.
- Preserve the approved headline and figures: `3,002`, `4 年 6,000+`, and `2026 年 8 月起单月 1,200+`.
- Keep `real-shoot` as the default works filter, followed by `ai-recreation` and `ai-batch`.
- Store the supplied WeChat QR image at original resolution; do not recompress or regenerate it.
- Do not publish a phone number, email address, or guessed textual WeChat ID.
- Do not add analytics, cookies, authentication, forms, a database, or new framework dependencies.
- Keep the existing GitHub Pages URL and deployment architecture.

---

### Task 1: Accessible WeChat contact card

**Files:**
- Create: `assets/contact/wechat-yang-hangjian.jpg`
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `script.js`
- Test: `tests/site-smoke.mjs`

**Interfaces:**
- Consumes: the supplied source image `C:/Users/Administrator/xwechat_files/wxid_qqjzht6qcea341_cac8/temp/RWTemp/2026-12/e346fe64dbfa54db12ea26567191d335/86dadec8a49e4d51be826d8b0692ac52.jpg`.
- Produces: `[data-wechat-open]` trigger(s), `#wechat-dialog`, `.wechat-dialog-close`, and `assets/contact/wechat-yang-hangjian.jpg`.

- [ ] **Step 1: Add failing contact and privacy checks**

Add these assertions to `tests/site-smoke.mjs` after the resume checks:

```js
const wechatRelativePath = "assets/contact/wechat-yang-hangjian.jpg";
const wechatPath = new URL(`../${wechatRelativePath}`, import.meta.url);
assert.ok(existsSync(wechatPath), "original WeChat QR image should exist");
assert.match(html, new RegExp(wechatRelativePath.replaceAll("/", "\\/")));
assert.match(html, /data-wechat-open/);
assert.match(html, /id=["']wechat-dialog["']/);
assert.match(html, /class=["'][^"']*wechat-dialog-close[^"']*["']/);
assert.match(html, /杭州｜AI 视频项目负责人 \+ 摄像师｜2027 年 1 月可到岗/);
assert.doesNotMatch(html, /mailto:|tel:/);
assert.match(script, /function openWechatDialog/);
assert.match(script, /function closeWechatDialog/);
assert.match(css, /\.wechat-qr-trigger/);
assert.match(css, /\.wechat-dialog/);
```

- [ ] **Step 2: Run the smoke test and verify the new checks fail**

Run:

```powershell
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tests/site-smoke.mjs
```

Expected: failure at `original WeChat QR image should exist`.

- [ ] **Step 3: Copy the QR image without transformation**

Create `assets/contact/`, copy the supplied JPG byte-for-byte, and verify equality:

```powershell
New-Item -ItemType Directory -Force -Path 'assets/contact' | Out-Null
Copy-Item -LiteralPath 'C:/Users/Administrator/xwechat_files/wxid_qqjzht6qcea341_cac8/temp/RWTemp/2026-12/e346fe64dbfa54db12ea26567191d335/86dadec8a49e4d51be826d8b0692ac52.jpg' -Destination 'assets/contact/wechat-yang-hangjian.jpg'
if ((Get-FileHash -Algorithm SHA256 'assets/contact/wechat-yang-hangjian.jpg').Hash -ne (Get-FileHash -Algorithm SHA256 'C:/Users/Administrator/xwechat_files/wxid_qqjzht6qcea341_cac8/temp/RWTemp/2026-12/e346fe64dbfa54db12ea26567191d335/86dadec8a49e4d51be826d8b0692ac52.jpg').Hash) { throw 'QR image copy mismatch' }
```

- [ ] **Step 4: Replace the footer contact card and add the QR dialog**

In `index.html`, keep the existing footer heading and replace the old GitHub-only card with this structure:

```html
<div class="contact-card contact-card--wechat">
  <span>WECHAT / DIRECT CONTACT</span>
  <strong>扫码添加微信</strong>
  <p>沟通岗位或内容项目</p>
  <button class="wechat-qr-trigger" type="button" data-wechat-open data-track="wechat_qr_open" aria-label="放大查看杨航健的微信二维码">
    <img src="assets/contact/wechat-yang-hangjian.jpg" alt="杨航健的微信二维码，扫码添加好友" width="960" height="1230">
  </button>
  <p class="contact-status">杭州｜AI 视频项目负责人 + 摄像师｜2027 年 1 月可到岗</p>
  <a class="contact-secondary-link" href="https://github.com/yhj28780-hash" target="_blank" rel="noreferrer">GitHub 公开主页 →</a>
</div>
```

Add this native dialog immediately after the existing resume dialog:

```html
<dialog id="wechat-dialog" class="wechat-dialog" aria-labelledby="wechat-dialog-title">
  <button class="wechat-dialog-close" type="button" aria-label="关闭微信二维码">&times;</button>
  <div class="wechat-dialog-copy">
    <p class="eyebrow">WECHAT / DIRECT CONTACT</p>
    <h2 id="wechat-dialog-title">扫码添加微信</h2>
    <p>沟通岗位或内容项目</p>
  </div>
  <img src="assets/contact/wechat-yang-hangjian.jpg" alt="杨航健的微信二维码大图" width="960" height="1230">
</dialog>
```

Add `data-track="resume_preview"`, `data-track="resume_download"`, and `data-track="works_view"` to the existing matching actions without adding an analytics listener.

- [ ] **Step 5: Add responsive styles**

In `styles.css`, preserve the dark footer palette and add focused rules for a 360px–390px card, a square thumbnail crop using `object-fit: contain`, and a full-height mobile dialog. Required behavior:

```css
.contact-card--wechat { width: min(390px, 100%); }
.wechat-qr-trigger { display: block; width: 100%; padding: 10px; border: 1px solid #394348; border-radius: 14px; background: #fff; cursor: zoom-in; }
.wechat-qr-trigger img { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; object-position: center 54%; border-radius: 9px; }
.contact-status { padding-top: 14px; border-top: 1px solid #394348; }
.contact-secondary-link { background: transparent !important; color: var(--mint) !important; padding-inline: 0 !important; }
.wechat-dialog { width: min(520px, calc(100vw - 32px)); max-height: 92svh; padding: 18px; border: 1px solid #394348; border-radius: 20px; background: var(--ink); color: var(--white); }
.wechat-dialog::backdrop { background: rgba(3,8,10,.84); backdrop-filter: blur(8px); }
.wechat-dialog > img { width: 100%; max-height: 72svh; object-fit: contain; border-radius: 14px; background: #fff; }
.wechat-dialog-close { position: absolute; top: 14px; right: 14px; width: 40px; height: 40px; border: 1px solid #465158; border-radius: 50%; background: #171d21; color: #fff; cursor: pointer; font-size: 24px; }
```

- [ ] **Step 6: Add native-dialog interaction**

In `script.js`, add the selectors and functions below alongside the existing resume dialog code:

```js
const wechatDialog = document.querySelector("#wechat-dialog");
const wechatOpeners = document.querySelectorAll("[data-wechat-open]");
const wechatDialogClose = document.querySelector(".wechat-dialog-close");

function openWechatDialog(event) {
  event?.preventDefault();
  if (!wechatDialog) return;
  if (typeof wechatDialog.showModal === "function") wechatDialog.showModal();
  else wechatDialog.setAttribute("open", "");
}

function closeWechatDialog() {
  if (!wechatDialog) return;
  if (typeof wechatDialog.close === "function") wechatDialog.close();
  else wechatDialog.removeAttribute("open");
}

wechatOpeners.forEach((opener) => opener.addEventListener("click", openWechatDialog));
wechatDialogClose?.addEventListener("click", closeWechatDialog);
wechatDialog?.addEventListener("click", (event) => {
  if (event.target === wechatDialog) closeWechatDialog();
});
```

Native dialog behavior supplies Esc-to-close and focus containment.

- [ ] **Step 7: Run the smoke test and commit**

Run the Node smoke test. Expected: `site smoke checks passed`.

```bash
git add index.html styles.css script.js tests/site-smoke.mjs assets/contact/wechat-yang-hangjian.jpg
git commit -m "feat: add WeChat contact card"
```

---

### Task 2: Social preview, favicon, and structured identity

**Files:**
- Create: `assets/brand/og-cover.png`
- Create: `assets/brand/favicon.png`
- Modify: `index.html`
- Test: `tests/site-smoke.mjs`

**Interfaces:**
- Consumes: the approved hero headline, dark/mint visual palette, and current hero imagery.
- Produces: absolute `og:image`/`twitter:image` metadata, PNG favicon, and one `Person` JSON-LD record.

- [ ] **Step 1: Add failing metadata and asset checks**

Add:

```js
const ogPath = new URL("../assets/brand/og-cover.png", import.meta.url);
const faviconPath = new URL("../assets/brand/favicon.png", import.meta.url);
assert.ok(existsSync(ogPath), "social preview image should exist");
assert.ok(existsSync(faviconPath), "PNG favicon should exist");
assert.match(html, /property=["']og:image["'] content=["']https:\/\/yhj28780-hash\.github\.io\/assets\/brand\/og-cover\.png["']/);
assert.match(html, /name=["']twitter:card["'] content=["']summary_large_image["']/);
assert.match(html, /name=["']twitter:image["'] content=["']https:\/\/yhj28780-hash\.github\.io\/assets\/brand\/og-cover\.png["']/);
assert.match(html, /rel=["']icon["'][^>]*href=["']assets\/brand\/favicon\.png["']/);
assert.match(html, /type=["']application\/ld\+json["']/);
assert.match(html, /"@type"\s*:\s*"Person"/);
assert.match(html, /"name"\s*:\s*"杨航健"/);
```

- [ ] **Step 2: Run the smoke test and verify failure**

Expected: failure at `social preview image should exist`.

- [ ] **Step 3: Generate and inspect exactly one social preview**

Use the image-generation tool once with the current hero image as reference and this brief:

```text
为杨航健的 AI 视频个人作品网站制作 1200×630 横版分享封面。深黑绿影棚背景，薄荷绿小标，高级时尚杂志风，延续网站首屏的胶片与服装影像语言。大标题必须准确为“从实拍到 AI，把视频生产做成稳定产能”，副标题“杨航健｜AI 视频项目负责人 + 摄像师”。文字高对比、留有安全边距，不出现二维码、联系方式、水印或虚假标识。
```

Inspect the returned image at original detail. Accept only if both Chinese text lines are complete and correct; otherwise use the one allowed retry with the same wording and stronger text-accuracy instruction. Save the accepted image as `assets/brand/og-cover.png`.

- [ ] **Step 4: Generate the raster favicon**

Use bundled Sharp to create a 256×256 PNG with background `#111518`, mint `YHJ` text, and no committed SVG:

```js
const sharp = require("C:/Users/Administrator/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp");
const svg = Buffer.from(`<svg width="256" height="256" xmlns="http://www.w3.org/2000/svg"><rect width="256" height="256" rx="54" fill="#111518"/><text x="128" y="151" text-anchor="middle" font-family="Arial,sans-serif" font-size="78" font-weight="800" letter-spacing="3" fill="#78d6c2">YHJ</text><circle cx="208" cy="61" r="10" fill="#78d6c2"/></svg>`);
await sharp(svg).png().toFile("assets/brand/favicon.png");
```

- [ ] **Step 5: Add metadata and JSON-LD**

Add the following to `index.html` head, using absolute URLs for share metadata:

```html
<meta property="og:image" content="https://yhj28780-hash.github.io/assets/brand/og-cover.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="杨航健 AI 视频个人作品网站分享封面">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="杨航健｜AI 内容生产负责人">
<meta name="twitter:description" content="从实拍到 AI，把视频生产做成稳定产能。">
<meta name="twitter:image" content="https://yhj28780-hash.github.io/assets/brand/og-cover.png">
<link rel="icon" type="image/png" href="assets/brand/favicon.png">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "杨航健",
  "jobTitle": "AI 视频项目负责人、摄像师",
  "url": "https://yhj28780-hash.github.io/",
  "sameAs": ["https://github.com/yhj28780-hash"],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "杭州",
    "addressRegion": "浙江",
    "addressCountry": "CN"
  }
}
</script>
```

- [ ] **Step 6: Run tests, inspect image dimensions, and commit**

Expected: smoke test passes; both PNG files are non-empty; OG image reports 1200×630.

```bash
git add index.html tests/site-smoke.mjs assets/brand/og-cover.png assets/brand/favicon.png
git commit -m "feat: add portfolio sharing identity"
```

---

### Task 3: Remove stale real-shoot media references without changing data

**Files:**
- Modify: `site-content.js`
- Test: `tests/site-smoke.mjs`

**Interfaces:**
- Consumes: the existing 16 verified real-shoot metric records and 19-item `REAL_SHOOT_GALLERY_FILES` list.
- Produces: `window.REAL_SHOOT_METRICS` as a standalone 16-item array and `window.PORTFOLIO_WORKS` with 5 recreation, 2 batch, and 19 gallery works.

- [ ] **Step 1: Add failing stale-path checks and immutable value checks**

Add:

```js
assert.doesNotMatch(content, /assets\/works\/real-shoot\//);
assert.equal(realShootMetrics.length, 16);
assert.deepEqual(
  Array.from(realShootMetrics, ({ sku, quarter, rank, clicks, salesAmount }) => [sku, quarter, rank, clicks, salesAmount]),
  [
    ["X53X042", "Q2", 4, 3033435, 417400.14],
    ["X64E005", "Q2", 5, 1664700, 399114.84],
    ["X59X004", "Q2", 7, 3540256, 365598.30],
    ["X63X008", "Q2", 8, 3011500, 347481.18],
    ["X64E011", "Q2", 11, 1836551, 275238.27],
    ["X55E011", "Q2", 14, 1685550, 255972.50],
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
```

If the existing source values differ from this table, stop and compare against the deployed `site-content.js`; do not silently change a verified value.

- [ ] **Step 2: Run the smoke test and verify stale-path failure**

Expected: failure because the old `assets/works/real-shoot/` references remain in source.

- [ ] **Step 3: Extract metrics into a standalone array**

In `site-content.js`:

1. Keep `RECREATION_MORE_WORKS` unchanged.
2. Replace the 16 old `category: "real-shoot"` work objects with a `const REAL_SHOOT_METRICS = [...]` array containing only `id`, `title`, `sku`, `platform`, `quarter`, `rank`, `clicks`, and `salesAmount`.
3. Assign `window.REAL_SHOOT_METRICS = REAL_SHOOT_METRICS;`.
4. Keep both AI batch objects byte-for-byte unchanged.
5. Build the initial `window.PORTFOLIO_WORKS` from `...RECREATION_MORE_WORKS` and the two AI batch objects only.
6. Keep `REAL_SHOOT_GALLERY_FILES` and its mapping unchanged.
7. Replace the final filter-based reassignment with:

```js
window.PORTFOLIO_WORKS = [
  ...window.PORTFOLIO_WORKS,
  ...REAL_SHOOT_GALLERY,
];
```

This removes all stale media strings while keeping the public 19-item gallery and the 16 verified metrics aligned by index.

- [ ] **Step 4: Run the full smoke test and commit**

Expected: `site smoke checks passed`; 26 works total; 16 metric rows; no `assets/works/real-shoot/` string.

```bash
git add site-content.js tests/site-smoke.mjs
git commit -m "refactor: separate real-shoot metrics from media"
```

---

### Task 4: Responsive QA, live-link verification, and GitHub Pages publication

**Files:**
- Verify: `index.html`
- Verify: `styles.css`
- Verify: `script.js`
- Verify: `site-content.js`
- Verify: `assets/contact/wechat-yang-hangjian.jpg`
- Verify: `assets/brand/og-cover.png`
- Verify: `assets/brand/favicon.png`

**Interfaces:**
- Consumes: all deliverables from Tasks 1–3.
- Produces: a tested commit series on top of current `origin/main`, then the updated public GitHub Pages site.

- [ ] **Step 1: Run the complete automated test**

```powershell
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tests/site-smoke.mjs
```

Expected: `site smoke checks passed`.

- [ ] **Step 2: Serve the site locally and run Playwright QA**

Start the existing static server on port 4173. At 1440×900 and 390×844, assert:

```js
document.documentElement.scrollWidth === document.documentElement.clientWidth
```

Then verify:

- The hero secondary CTA reaches `#works`.
- `真人实拍` is initially pressed and the proof block is visible.
- Six real-shoot cards render initially and the toggle reports 19 total.
- Resume preview opens and closes.
- QR thumbnail opens `#wechat-dialog`; Esc closes it; reopening and clicking the backdrop closes it.
- AI recreation and AI batch filters become pressed when selected.
- No page errors or failed same-origin asset responses occur.

- [ ] **Step 3: Verify local referenced assets**

Parse `index.html`, `styles.css`, `script.js`, and `site-content.js`; check all same-origin currently displayed `.png`, `.jpg`, `.webp`, `.pdf`, and `.mp4` paths exist. Do not treat the GitHub Release video URLs as local files; HEAD-check those URLs instead.

- [ ] **Step 4: Rebase publication branch safely onto the latest remote**

Fetch `origin/main`. If it still equals the implementation base, continue. If it advanced, rebase the feature commits onto the new `origin/main`, resolve only overlapping files intentionally, and rerun Steps 1–3. Never reset or discard the separate dirty legacy worktree.

- [ ] **Step 5: Push the tested branch head to GitHub Pages main**

Push with an explicit refspec:

```bash
git push origin HEAD:main
```

Expected: push succeeds without force.

- [ ] **Step 6: Poll the public site and re-run live checks**

Wait for `https://yhj28780-hash.github.io/` to serve the new commit, then verify:

- Homepage, CSS, JavaScript, resume PDF, QR JPG, OG PNG, and favicon PNG return HTTP 200.
- Live metadata includes the absolute OG image, Twitter card, favicon, and `Person` JSON-LD.
- Live contact card text and QR dialog are present.
- All 64 previously visible media URLs still return HTTP 200.
- The 20 stale old paths are absent from the deployed `site-content.js`.

- [ ] **Step 7: Restore the user's browser location and hand off**

Open the deployed homepage and leave the browser at `https://yhj28780-hash.github.io/#contact` so the user can immediately inspect the new contact area. Report only the public URL, the visible changes, and validation outcome.
