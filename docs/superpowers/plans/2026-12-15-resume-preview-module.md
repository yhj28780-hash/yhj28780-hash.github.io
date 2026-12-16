# Resume Preview Module Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an accessible in-site preview and download experience for Yang Hangjian's V2 PDF resume without changing any portfolio videos, SKUs, metrics, or ordering.

**Architecture:** Store the verified PDF as a static site asset and expose it through progressive-enhancement links in the navigation and About section. JavaScript upgrades those links into one native `<dialog>` preview, while the underlying PDF URL remains usable when inline preview or JavaScript is unavailable.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node.js smoke tests, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-15-resume-preview-module-design.md`

## Global Constraints

- Do not modify `site-content.js`, `assets/works/`, any video, any SKU, exposure UV, sales amount, or portfolio ordering.
- Copy the already verified V2 PDF byte-for-byte; do not compress, regenerate, or transcode it.
- Use `assets/resume/yang-hangjian-ai-video-resume-v2.pdf` as the public asset path.
- Present preview before download, with a direct-download fallback.
- Preserve keyboard, mobile, and no-JavaScript access.
- Keep the existing GitHub Pages architecture and public URL.

---

### Task 1: Add the resume asset and accessible preview markup

**Files:**
- Create: `assets/resume/yang-hangjian-ai-video-resume-v2.pdf`
- Modify: `tests/site-smoke.mjs`
- Modify: `index.html`
- Modify: `styles.css`

**Interfaces:**
- Consumes: verified source PDF at `E:/codex测试作品/种草类/模特遮脸/codex复刻视频/output/pdf/杨航健_AI视频项目负责人_简历_V2.pdf`.
- Produces: the stable URL `assets/resume/yang-hangjian-ai-video-resume-v2.pdf`, two links marked with `data-resume-open`, and `#resume-dialog` with preview, open, download, and close actions.

- [ ] **Step 1: Add failing asset and markup checks**

Append these assertions to `tests/site-smoke.mjs` after the existing HTML asset checks:

```js
const resumeRelativePath = "assets/resume/yang-hangjian-ai-video-resume-v2.pdf";
const resumePath = new URL(`../${resumeRelativePath}`, import.meta.url);
assert.ok(existsSync(resumePath), "verified V2 resume PDF should exist");
if (existsSync(resumePath)) {
  const resumeBytes = readFileSync(resumePath);
  assert.ok(resumeBytes.length > 200_000, "resume PDF should retain the verified source quality");
  assert.equal(resumeBytes.subarray(0, 4).toString("ascii"), "%PDF");
}
assert.equal((html.match(/data-resume-open/g) || []).length, 2);
assert.match(html, /id=["']resume-dialog["']/);
assert.match(html, /id=["']resume-preview["']/);
assert.match(html, /download=["']杨航健_AI视频项目负责人_简历_V2\.pdf["']/);
assert.match(html, new RegExp(resumeRelativePath.replaceAll("/", "\\/")));
```

- [ ] **Step 2: Run the smoke test and verify failure**

Run:

```powershell
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tests\site-smoke.mjs
```

Expected: failure at `verified V2 resume PDF should exist`.

- [ ] **Step 3: Copy the verified PDF and compare hashes**

Create `assets/resume/`, copy the verified source PDF to the public asset path, and compare SHA-256 hashes with `Get-FileHash`. Require identical hashes before continuing.

- [ ] **Step 4: Add progressive-enhancement resume links**

In `index.html`, add the navigation link before “联系我”:

```html
<a href="assets/resume/yang-hangjian-ai-video-resume-v2.pdf" data-resume-open>个人简历</a>
```

Add the About-section action inside `.profile-card`:

```html
<a class="profile-resume-link" href="assets/resume/yang-hangjian-ai-video-resume-v2.pdf" data-resume-open>查看完整简历</a>
```

Both links must remain useful without JavaScript.

- [ ] **Step 5: Add the shared resume dialog**

Insert this dialog before the existing work dialog:

```html
<dialog id="resume-dialog" class="resume-dialog" aria-labelledby="resume-dialog-title">
  <div class="resume-dialog-shell">
    <header class="resume-dialog-header">
      <div>
        <p class="eyebrow">RESUME / PROFILE</p>
        <h2 id="resume-dialog-title">杨航健｜个人简历</h2>
      </div>
      <div class="resume-dialog-actions">
        <a class="resume-open-link" href="assets/resume/yang-hangjian-ai-video-resume-v2.pdf" target="_blank" rel="noreferrer">新窗口预览</a>
        <a class="resume-download-link" href="assets/resume/yang-hangjian-ai-video-resume-v2.pdf" download="杨航健_AI视频项目负责人_简历_V2.pdf">下载 PDF</a>
        <button class="resume-dialog-close" type="button" aria-label="关闭个人简历预览">×</button>
      </div>
    </header>
    <div class="resume-preview-wrap">
      <object id="resume-preview" data="assets/resume/yang-hangjian-ai-video-resume-v2.pdf#view=FitH" type="application/pdf">
        <div class="resume-preview-fallback">
          <strong>当前浏览器无法在页面内预览 PDF</strong>
          <p>你可以在新窗口打开简历，再选择下载。</p>
          <a href="assets/resume/yang-hangjian-ai-video-resume-v2.pdf" target="_blank" rel="noreferrer">在新窗口打开简历</a>
        </div>
      </object>
    </div>
  </div>
</dialog>
```

- [ ] **Step 6: Style the two entry points and full-screen preview**

Add focused styles to `styles.css`:

```css
.profile-resume-link { display: inline-flex; margin-top: 20px; padding: 11px 16px; border-radius: 999px; background: var(--mint); color: var(--ink); font-size: 11px; font-weight: 800; }
.resume-dialog { width: min(1180px, calc(100vw - 32px)); height: min(92vh, 920px); max-width: none; max-height: none; padding: 0; border: 1px solid #394348; border-radius: 20px; background: var(--ink); color: var(--white); overflow: hidden; }
.resume-dialog::backdrop { background: rgba(3, 8, 10, .82); backdrop-filter: blur(8px); }
.resume-dialog-shell { display: grid; grid-template-rows: auto minmax(0, 1fr); height: 100%; }
.resume-dialog-header { display: flex; justify-content: space-between; gap: 20px; align-items: center; padding: 18px 22px; border-bottom: 1px solid #394348; }
.resume-dialog-header h2 { margin: 4px 0 0; font-size: clamp(20px, 3vw, 30px); }
.resume-dialog-actions { display: flex; align-items: center; gap: 10px; }
.resume-dialog-actions a, .resume-dialog-close { display: inline-flex; align-items: center; justify-content: center; min-height: 40px; padding: 0 14px; border: 1px solid #465158; border-radius: 999px; color: var(--white); background: #171d21; font: inherit; cursor: pointer; }
.resume-download-link { border-color: var(--mint) !important; background: var(--mint) !important; color: var(--ink) !important; font-weight: 800 !important; }
.resume-dialog-close { width: 40px; padding: 0; font-size: 24px; }
.resume-preview-wrap { min-height: 0; padding: 12px; background: #242a2d; }
.resume-preview { width: 100%; height: 100%; border: 0; border-radius: 12px; background: #f4f2ec; }
.resume-preview-fallback { display: grid; place-content: center; height: 100%; padding: 28px; color: var(--ink); text-align: center; }
body.resume-preview-open { overflow: hidden; }
```

Add an `@media (max-width: 820px)` adjustment that makes the dialog fill the viewport, stacks the header content, keeps the close control at the top right, and leaves both “新窗口预览” and “下载 PDF” touch targets visible.

- [ ] **Step 7: Run the smoke test**

Run the Node smoke test. Expected: it progresses beyond all Task 1 asset and markup checks; JavaScript interaction checks added in Task 2 may still fail.

- [ ] **Step 8: Commit the asset and markup**

```powershell
git add -- assets/resume/yang-hangjian-ai-video-resume-v2.pdf index.html styles.css tests/site-smoke.mjs
git commit -m "feat: add resume preview markup and PDF"
```

---

### Task 2: Implement dialog behavior and regression protection

**Files:**
- Modify: `tests/site-smoke.mjs`
- Modify: `script.js`

**Interfaces:**
- Consumes: `[data-resume-open]`, `#resume-dialog`, and `.resume-dialog-close` from Task 1.
- Produces: `openResumePreview(trigger)`, `closeResumePreview()`, focus restoration, backdrop dismissal, Escape handling through native dialog cancellation, and body-scroll locking.

- [ ] **Step 1: Add failing interaction-source checks**

Add these assertions to `tests/site-smoke.mjs`:

```js
assert.match(script, /function openResumePreview/);
assert.match(script, /function closeResumePreview/);
assert.match(script, /resumeDialog\.showModal\(\)/);
assert.match(script, /resume-preview-open/);
assert.match(script, /lastResumeTrigger\?\.focus\(\)/);
assert.match(script, /resumeDialog\?\.addEventListener\(["']click["']/);
assert.match(script, /resumeDialog\?\.addEventListener\(["']close["']/);
```

- [ ] **Step 2: Run the smoke test and verify failure**

Run the Node smoke test. Expected: failure because `openResumePreview` is not present.

- [ ] **Step 3: Add dialog references and state**

At the top of `script.js`, add:

```js
const resumeTriggers = [...document.querySelectorAll("[data-resume-open]")];
const resumeDialog = document.querySelector("#resume-dialog");
const resumeDialogClose = document.querySelector(".resume-dialog-close");
let lastResumeTrigger = null;
```

- [ ] **Step 4: Implement open and close behavior**

Add:

```js
function openResumePreview(trigger) {
  if (!resumeDialog?.showModal) return false;
  lastResumeTrigger = trigger;
  document.body.classList.add("resume-preview-open");
  resumeDialog.showModal();
  resumeDialogClose?.focus();
  return true;
}

function closeResumePreview() {
  if (resumeDialog?.open) resumeDialog.close();
}
```

Register each trigger so it calls `preventDefault()` only when `openResumePreview(trigger)` succeeds. Register the close button, a dialog click handler that closes only when `event.target === resumeDialog`, and a `close` handler that removes `resume-preview-open` and calls `lastResumeTrigger?.focus()`.

- [ ] **Step 5: Run all tests**

Run:

```powershell
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tests\site-smoke.mjs
```

Expected: `site smoke checks passed`.

- [ ] **Step 6: Prove portfolio content is unchanged**

Run:

```powershell
git diff --exit-code origin/main -- site-content.js assets/works
```

Expected: no output and exit code 0.

- [ ] **Step 7: Verify PDF byte identity and repository state**

Compare SHA-256 hashes between the delivery PDF and website PDF again. Run `git diff --check` and confirm only `script.js` and `tests/site-smoke.mjs` remain for the Task 2 commit.

- [ ] **Step 8: Commit interaction behavior**

```powershell
git add -- script.js tests/site-smoke.mjs
git commit -m "feat: add accessible resume preview interaction"
```

---

### Task 3: Validate the finished branch for publication

**Files:**
- Verify: `index.html`
- Verify: `styles.css`
- Verify: `script.js`
- Verify: `assets/resume/yang-hangjian-ai-video-resume-v2.pdf`
- Verify: `tests/site-smoke.mjs`

**Interfaces:**
- Consumes: the complete Task 1 and Task 2 implementation.
- Produces: a clean, tested branch ready to merge into the GitHub Pages `main` branch.

- [ ] **Step 1: Run the complete site test**

Run the bundled Node executable against `tests/site-smoke.mjs`. Require `site smoke checks passed`.

- [ ] **Step 2: Verify no video or data changes**

Run:

```powershell
git diff --exit-code origin/main -- site-content.js assets/works
```

Expected: no changes.

- [ ] **Step 3: Inspect the final changed-file list**

Run:

```powershell
git diff --name-status origin/main...HEAD
```

Expected implementation files: the PDF asset, `index.html`, `styles.css`, `script.js`, `tests/site-smoke.mjs`, plus this feature's design and plan documents. No video or portfolio data files may appear.

- [ ] **Step 4: Confirm clean branch status**

Run `git status --short`. Expected: no output.

- [ ] **Step 5: Hand off to branch completion**

Use the finishing-a-development-branch workflow to present local merge, push/PR, or keep-branch options. After the user chooses local merge, update the current remote `main` safely, rerun the smoke test, publish to GitHub Pages, and verify that both the public PDF URL and page return successful responses.
