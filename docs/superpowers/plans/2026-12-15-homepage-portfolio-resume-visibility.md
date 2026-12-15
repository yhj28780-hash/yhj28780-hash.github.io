# Homepage Portfolio and Resume Visibility Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the homepage lead visitors to the work gallery, show real-person shoots first, and expose a compact resume summary with preview and PDF download actions directly under the hero buttons.

**Architecture:** Keep the existing static HTML, CSS, vanilla JavaScript, and GitHub Pages structure. Update only homepage markup, presentation, initial filter state, and smoke-test assertions; reuse the current PDF asset and dialog behavior rather than adding a second preview system.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node.js smoke tests, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-15-homepage-portfolio-resume-visibility-design.md`

## Global Constraints

- Do not modify `site-content.js`, `assets/works/`, any video file, SKU, exposure UV, sales amount, or portfolio item ordering inside a category.
- Keep `assets/resume/yang-hangjian-ai-video-resume-v2.pdf` byte-for-byte unchanged.
- Keep the existing resume dialog and progressive-enhancement behavior.
- Use `6,000+` as the four-year career total and `1,200+` as the monthly output since August 2026 in the homepage cover metrics; keep `3,002` only in the specific AI batch case.
- Change only the hero work link, filter button order/default, hero resume summary, responsive styles, and their tests.
- Preserve the existing GitHub Pages architecture and public URL.

---

### Task 1: Prioritize the work gallery and real-person shoots

**Files:**
- Modify: `tests/site-smoke.mjs`
- Modify: `index.html`
- Modify: `script.js`

**Interfaces:**
- Consumes: the existing `#works` section and `renderWorks(category)` function.
- Produces: a hero link to `#works`, filter order `real-shoot` → `ai-recreation` → `ai-batch`, and initial category `real-shoot`.

- [ ] **Step 1: Add failing navigation and default-filter checks**

Add the following HTML assertions after the base HTML checks in `tests/site-smoke.mjs`:

```js
assert.match(html, /class=["'][^"']*button-secondary[^"']*["'][^>]*href=["']#works["'][^>]*>我的作品<\/a>/);

const filterMarkup = html.match(/<div class=["']work-filters["'][\s\S]*?<\/div>/)?.[0] || "";
const realShootIndex = filterMarkup.indexOf("data-filter=\"real-shoot\"");
const recreationIndex = filterMarkup.indexOf("data-filter=\"ai-recreation\"");
const batchIndex = filterMarkup.indexOf("data-filter=\"ai-batch\"");
assert.ok(realShootIndex >= 0 && realShootIndex < recreationIndex && recreationIndex < batchIndex);
assert.match(filterMarkup, /class=["']is-active["'][^>]*data-filter=["']real-shoot["'][^>]*aria-pressed=["']true["']/);
```

Add the following JavaScript assertions after `const script = readFileSync(...)`:

```js
assert.match(script, /let activeCategory = ["']real-shoot["']/);
assert.match(script, /renderWorks\(["']real-shoot["']\)/);
```

- [ ] **Step 2: Run the smoke test and verify failure**

Run:

```powershell
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tests/site-smoke.mjs
```

Expected: failure because the secondary hero action still targets `#workflow` and `ai-batch` is still the initial category.

- [ ] **Step 3: Change the hero work action and filter markup**

Replace the secondary hero action in `index.html` with:

```html
<a class="button button-secondary" href="#works">我的作品</a>
```

Replace the three filter buttons with:

```html
<button type="button" class="is-active" data-filter="real-shoot" aria-pressed="true">真人实拍</button>
<button type="button" data-filter="ai-recreation" aria-pressed="false">更多 AI 真人复刻</button>
<button type="button" data-filter="ai-batch" aria-pressed="false">AI 批量作品</button>
```

- [ ] **Step 4: Change the JavaScript initial category**

In `script.js`, replace both initial `ai-batch` values:

```js
let activeCategory = "real-shoot";
```

and:

```js
renderWorks("real-shoot");
```

- [ ] **Step 5: Run the smoke test**

Run the Node smoke test. Expected: `site smoke checks passed`.

- [ ] **Step 6: Commit the work-priority change**

```powershell
git add -- index.html script.js tests/site-smoke.mjs
git commit -m "feat: prioritize real shoot portfolio"
```

---

### Task 2: Add the compact hero resume card

**Files:**
- Modify: `tests/site-smoke.mjs`
- Modify: `index.html`
- Modify: `styles.css`

**Interfaces:**
- Consumes: the existing `[data-resume-open]` trigger behavior and stable resume PDF URL.
- Produces: `.hero-resume-card`, one additional preview trigger, and one direct PDF download action.

- [ ] **Step 1: Add failing resume-card checks**

Update the current resume-trigger count from `2` to `3`, then add these HTML assertions next to the existing resume checks:

```js
assert.match(html, /class=["'][^"']*hero-resume-card[^"']*["']/);
assert.match(html, /AI 视频项目负责人 \+ 摄像师/);
assert.match(html, /四年累计完成 6,000\+ 条视频/);
assert.match(html, /2026 年 8 月起单人单月各类视频产出约 1,200 条/);
assert.match(html, /class=["'][^"']*hero-resume-preview[^"']*["'][^>]*data-resume-open/);
assert.match(html, /class=["'][^"']*hero-resume-download[^"']*["'][^>]*download=["']杨航健_AI视频项目负责人_简历_V2\.pdf["']/);
```

Add these style assertions after `const css = readFileSync(...)`:

```js
assert.match(css, /\.hero-resume-card/);
assert.match(css, /\.hero-resume-actions/);
```

- [ ] **Step 2: Run the smoke test and verify failure**

Run the Node smoke test. Expected: failure because `.hero-resume-card` is not present.

- [ ] **Step 3: Add the hero resume markup**

Insert this block immediately after `.hero-actions` in `index.html`:

```html
<article class="hero-resume-card" aria-label="杨航健个人简历简介">
  <div class="hero-resume-copy">
    <p class="hero-resume-label">个人简历 / RESUME</p>
    <h2>杨航健 <span>AI 视频项目负责人 + 摄像师</span></h2>
    <p>独立负责服装全品类的抖音、电商主图、真人实拍与 AI 视频内容产出；四年累计完成 6,000+ 条视频，2026 年 8 月起单人单月各类视频产出约 1,200 条。</p>
  </div>
  <div class="hero-resume-actions">
    <a class="hero-resume-preview" href="assets/resume/yang-hangjian-ai-video-resume-v2.pdf" data-resume-open>预览完整简历</a>
    <a class="hero-resume-download" href="assets/resume/yang-hangjian-ai-video-resume-v2.pdf" download="杨航健_AI视频项目负责人_简历_V2.pdf">下载 PDF</a>
  </div>
</article>
```

- [ ] **Step 4: Add desktop styles**

Add after `.hero-actions` in `styles.css`:

```css
.hero-resume-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 24px;
  align-items: center;
  max-width: 760px;
  margin-top: 20px;
  padding: 18px 20px;
  border: 1px solid rgba(255,255,255,.18);
  border-radius: 16px;
  background: rgba(9,14,16,.76);
  box-shadow: 0 18px 50px rgba(0,0,0,.24);
  backdrop-filter: blur(14px);
}
.hero-resume-label { margin: 0 0 7px; color: var(--mint); font-size: 10px; font-weight: 800; letter-spacing: .14em; }
.hero-resume-copy h2 { display: flex; flex-wrap: wrap; gap: 6px 12px; align-items: baseline; margin: 0; font-size: 22px; }
.hero-resume-copy h2 span { color: #d3dbde; font-size: 12px; font-weight: 600; }
.hero-resume-copy > p:last-child { margin: 8px 0 0; color: #aeb8bd; font-size: 11px; line-height: 1.65; }
.hero-resume-actions { display: flex; gap: 8px; }
.hero-resume-actions a { display: inline-flex; align-items: center; justify-content: center; min-height: 40px; padding: 0 14px; border-radius: 999px; font-size: 11px; font-weight: 800; white-space: nowrap; }
.hero-resume-preview { background: var(--mint); color: var(--ink); }
.hero-resume-download { border: 1px solid rgba(255,255,255,.34); color: var(--white); }
```

- [ ] **Step 5: Add narrow-screen styles**

Inside `@media (max-width: 820px)`, add:

```css
.hero { height: auto; min-height: 860px; }
.hero-content { padding-top: calc(var(--header) + 52px); padding-bottom: 110px; }
.hero-resume-card { grid-template-columns: 1fr; gap: 14px; max-width: 620px; }
.hero-resume-actions { flex-wrap: wrap; }
.hero-resume-actions a { flex: 1 1 140px; }
```

Inside `@media (max-width: 580px)`, add:

```css
.hero-resume-card { padding: 15px; }
.hero-resume-copy h2 { font-size: 19px; }
```

- [ ] **Step 6: Run the smoke test**

Run the Node smoke test. Expected: `site smoke checks passed`.

- [ ] **Step 7: Prove portfolio data and media are unchanged**

Run:

```powershell
git diff --exit-code origin/main -- site-content.js assets/works
Get-FileHash assets/resume/yang-hangjian-ai-video-resume-v2.pdf -Algorithm SHA256
```

Expected: no portfolio/media diff and PDF SHA-256 `06527E821276F943A8B605799BE9858A622086DCBFA13208A0AA86AC2673D550`.

- [ ] **Step 8: Commit the resume-card change**

```powershell
git add -- index.html styles.css tests/site-smoke.mjs
git commit -m "feat: surface resume summary in hero"
```

---

### Task 3: Validate and prepare publication

**Files:**
- Verify: `index.html`
- Verify: `styles.css`
- Verify: `script.js`
- Verify: `tests/site-smoke.mjs`

**Interfaces:**
- Consumes: Tasks 1 and 2.
- Produces: a clean, tested branch ready for the existing GitHub Pages publication flow.

- [ ] **Step 1: Run the complete site test**

```powershell
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tests/site-smoke.mjs
```

Expected: `site smoke checks passed`.

- [ ] **Step 2: Check formatting and protected files**

```powershell
git diff --check
git diff --exit-code origin/main -- site-content.js assets/works assets/resume/yang-hangjian-ai-video-resume-v2.pdf
```

Expected: no output and exit code `0` from both commands.

- [ ] **Step 3: Inspect the changed-file list**

```powershell
git diff --name-status origin/main...HEAD
git status --short
```

Expected implementation files: `index.html`, `styles.css`, `script.js`, `tests/site-smoke.mjs`, this design spec, and this plan. No video or portfolio data files may appear, and the branch must be clean.

- [ ] **Step 4: Complete the branch and publish**

Use the finishing-a-development-branch workflow. After integration approval, update the current remote `main` safely, rerun the smoke test, publish through the existing GitHub Pages architecture, and verify that the homepage and resume PDF return successful responses.
