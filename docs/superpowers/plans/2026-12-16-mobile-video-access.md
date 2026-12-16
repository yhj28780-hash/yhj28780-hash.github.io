# Mobile Video Access Implementation Plan

**Goal:** Make every portfolio video reliably discoverable and playable from a phone without changing source media, order, SKU, or verified metrics.

**Architecture:** Keep the existing lazy-loaded modal player, publish the mobile reveal fix, and add an explicit new-window fallback plus visible load-error state to each work dialog. Comparison videos keep their existing behavior.

**Tech Stack:** Static HTML, vanilla JavaScript, CSS, Node smoke tests, GitHub Pages, Aliyun OSS media.

## Global Constraints

- Do not modify or compress original videos.
- Do not change work order, SKU, UV/clicks, sales amount, or other verified data.
- Keep `media.yanghangjian.top` as the media origin.
- Preserve the existing three comparison videos and resume links.

### Task 1: Add regression coverage

**Files:** `tests/site-smoke.mjs`

- Assert the reveal observer threshold is `0.01`.
- Assert the work dialog has a mobile fallback link and a load-error message hook.
- Run the smoke test and confirm it fails before the implementation.

### Task 2: Harden the work dialog

**Files:** `index.html`, `script.js`, `styles.css`

- Add a `dialog-video-fallback` link next to the work video.
- Add a `dialog-video-error` message hidden by default.
- When a work opens, set the fallback href to the same OSS URL, reveal the video, and reset error state.
- On `error`, hide the broken player controls and show the fallback link/message; on `loadeddata`, clear the error state.
- Keep comparisons unchanged.

### Task 3: Validate and publish

- Run `node tests/site-smoke.mjs`.
- Commit and push the mobile fix.
- Verify homepage, `#works`, all three filters, representative work video URLs, resume PDF, robots, and sitemap.
- Reset any temporary mobile viewport override.
