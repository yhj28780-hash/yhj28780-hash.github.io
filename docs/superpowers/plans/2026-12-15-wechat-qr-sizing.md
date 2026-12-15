# Compact WeChat QR Sizing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the contact-card WeChat image compact and preserve the original portrait aspect ratio without cropping or stretching.

**Architecture:** Keep the existing HTML, image file, dialog, and JavaScript behavior. Change only the QR thumbnail CSS and add smoke-test assertions that lock the approved desktop and mobile widths and prohibit square cropping.

**Tech Stack:** Static HTML/CSS/JavaScript, Node.js smoke tests, Playwright visual verification, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-15-wechat-qr-sizing-design.md`

## Global Constraints

- Reuse `assets/contact/wechat-yang-hangjian.jpg` without editing or recompressing it.
- Desktop thumbnail width is `160px`; mobile thumbnail width is `140px`.
- Preserve the source aspect ratio with `height: auto`.
- Do not use `aspect-ratio: 1 / 1` or `object-fit: cover` on the contact-card thumbnail.
- Preserve the existing click-to-enlarge dialog and all resume, portfolio, video, SKU, and sales data.

---

### Task 1: Compact QR Thumbnail and Publish

**Files:**
- Modify: `tests/site-smoke.mjs`
- Modify: `styles.css`

**Interfaces:**
- Consumes: Existing `.wechat-qr-trigger`, `.wechat-qr-trigger img`, and `#wechat-dialog` markup and behavior.
- Produces: A centered `160px` desktop / `140px` mobile thumbnail that opens the unchanged dialog.

- [ ] **Step 1: Write the failing CSS contract test**

Add these assertions after the existing WeChat CSS assertions in `tests/site-smoke.mjs`:

```js
assert.match(css, /\.wechat-qr-trigger\s*\{[^}]*width:\s*160px/s);
assert.match(css, /\.wechat-qr-trigger img\s*\{[^}]*height:\s*auto/s);
assert.doesNotMatch(css, /\.wechat-qr-trigger img\s*\{[^}]*(?:aspect-ratio:\s*1\s*\/\s*1|object-fit:\s*cover)/s);
assert.match(css, /@media\s*\(max-width:\s*820px\)[\s\S]*\.wechat-qr-trigger\s*\{[^}]*width:\s*140px/s);
```

- [ ] **Step 2: Run the smoke test and verify it fails**

Run:

```powershell
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tests/site-smoke.mjs
```

Expected: FAIL because the current thumbnail is full width and forces a square crop.

- [ ] **Step 3: Implement the compact thumbnail CSS**

Replace the current thumbnail rules in `styles.css` with:

```css
.wechat-qr-trigger {
  display: block;
  width: 160px;
  max-width: 100%;
  margin-inline: auto;
  padding: 8px;
  border: 1px solid #394348;
  border-radius: 12px;
  background: #fff;
  cursor: zoom-in;
}
.wechat-qr-trigger img {
  width: 100%;
  height: auto;
  border-radius: 8px;
}
```

Inside the existing `@media (max-width: 820px)` block, add:

```css
.wechat-qr-trigger { width: 140px; }
```

- [ ] **Step 4: Run automated and visual verification**

Run the smoke test again; expected result: `site smoke checks passed`.

Use Playwright at `1440 × 900` and `390 × 844` to verify:

- no horizontal overflow;
- thumbnail widths are `160px` and `140px` respectively;
- rendered image ratio matches `962 / 1231` within normal browser rounding;
- QR dialog opens and closes with Escape;
- no same-origin response returns status `400` or higher.

- [ ] **Step 5: Commit and publish**

```powershell
git add styles.css tests/site-smoke.mjs
git commit -m "fix: compact WeChat QR preview"
git fetch origin
git push origin HEAD:main
```

Wait for the GitHub Pages deployment to complete, then verify the public contact section and QR asset return HTTP `200`.
