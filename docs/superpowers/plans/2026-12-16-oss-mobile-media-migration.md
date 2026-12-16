# OSS Mobile-Compatible Media Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Serve every portfolio video and the resume PDF from an HTTPS-enabled Aliyun OSS media subdomain using mobile-compatible files.

**Architecture:** Keep the static website, posters, and metadata on GitHub Pages. Route only MP4 and PDF assets through `https://media.yanghangjian.top`, backed by an Aliyun OSS Hong Kong Bucket so the custom domain does not require ICP filing.

**Tech Stack:** Static HTML, vanilla JavaScript, Node.js smoke tests, GitHub Pages, Aliyun OSS, Aliyun DNS.

**Spec:** `docs/superpowers/specs/2026-12-16-oss-mobile-media-migration-design.md`

## Global Constraints

- Do not alter portfolio ordering, SKU, quarter, rank, UV/clicks, sales, copy, or posters.
- Do not overwrite or recompress source videos.
- Publish only after all 33 objects, HTTPS, DNS, MP4 Range requests, PDF, desktop, and mobile checks pass.

---

### Task 1: Finish and validate OSS delivery

**Files:**
- Verify: `work/mobile-compatible-2026-12-16/*`

**Interfaces:**
- Consumes: 32 validated H.264 MP4 files and one PDF.
- Produces: `https://media.yanghangjian.top/<filename>`.

- [ ] Confirm the Hong Kong Bucket has public access blocking disabled and ACL set to `public-read`.
- [ ] Upload all 33 files and require `上传成功(33)` and `上传失败(0)`.
- [ ] Bind `media.yanghangjian.top` to the Bucket and add its exact Aliyun-provided CNAME target in DNS.
- [ ] Configure a valid HTTPS certificate for `media.yanghangjian.top`.
- [ ] Verify a representative MP4 returns `video/mp4`, supports byte ranges, and does not return `x-oss-force-download: true` or `Content-Disposition: attachment`.
- [ ] Verify the PDF returns `application/pdf` and opens inline.

### Task 2: Lock the media URL contract in tests

**Files:**
- Modify: `tests/site-smoke.mjs`

**Interfaces:**
- Consumes: evaluated `window.PORTFOLIO_WORKS` and `window.RECREATION_COMPARISONS`.
- Produces: regression checks requiring every video and resume URL to use `https://media.yanghangjian.top/`.

- [ ] Replace local-video existence assertions and GitHub Release URL assertions with exact OSS media URL checks.
- [ ] Assert the CNAME file contains `yanghangjian.top` instead of asserting that it is absent.
- [ ] Assert every resume link and embedded PDF points to the OSS URL.
- [ ] Run `npm test` and verify the new assertions fail before URL implementation.

### Task 3: Switch website media references

**Files:**
- Modify: `site-content.js`
- Modify: `index.html`

**Interfaces:**
- Produces: `const OSS_MEDIA_BASE = "https://media.yanghangjian.top"` and URL-only changes for video/PDF assets.

- [ ] Add one OSS media base constant in `site-content.js`.
- [ ] Change real-shoot, AI recreation, comparison, and AI batch video properties to `${OSS_MEDIA_BASE}/<filename>`.
- [ ] Change all resume `href`, `data`, and fallback links in `index.html` to `https://media.yanghangjian.top/yang-hangjian-ai-video-resume-v2.pdf`.
- [ ] Run `npm test` and require `site smoke checks passed`.
- [ ] Run `git diff --check` and inspect the diff to prove no arrays, order, metrics, or copy changed.

### Task 4: Publish and perform live QA

**Files:**
- Verify: `index.html`, `site-content.js`, `tests/site-smoke.mjs`

**Interfaces:**
- Produces: live `https://yanghangjian.top/` using OSS media delivery.

- [ ] Commit only the design, plan, test, and URL-reference changes.
- [ ] Push the current branch to the GitHub Pages `main` branch.
- [ ] Verify the deployed HTML and JavaScript reference the OSS media domain.
- [ ] Check homepage, works, contact, resume, representative videos, `robots.txt`, and `sitemap.xml` on desktop and a 375-pixel mobile viewport.
- [ ] Confirm all public URLs return successful responses before handoff.
