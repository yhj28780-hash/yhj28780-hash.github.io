# Android Real-Shoot Video Compatibility Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the 19 active HEVC real-shoot playback files with high-quality H.264/AAC mobile-compatible copies while preserving the original files and every existing portfolio mapping.

**Architecture:** Protect the current HEVC state with a permanent Git tag, convert into an isolated output directory, validate every derivative before copying it into the site, and keep the existing filenames so no content mapping changes. Publish the smaller H.264 site through the existing GitHub Pages `main` branch and verify public delivery with codec, HTTP, and site smoke checks.

**Tech Stack:** PowerShell, FFmpeg/FFprobe, Node.js smoke tests, static HTML/JavaScript, Git, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-16-android-video-compatibility-design.md`

## Global Constraints

- Process exactly 19 files from `assets/works/real-shoot-gallery`.
- Preserve the current file basenames, 19-work ordering, 16 performance records, SKU mapping, posters, and click-to-load behavior.
- Produce MP4 files with H.264 High Profile Level 4.1, yuv420p, AAC 160 kbps, 1080×1920 maximum dimensions, source frame rate, CRF 18, slow preset, and `faststart`.
- Keep duration difference at or below 0.1 seconds and retain one audio stream per output.
- Never modify the user's source files; protect the current HEVC commit with tag `real-shoot-hevc-originals-v1` before replacement.
- Keep the final Pages tree below 1 GB.

---

### Task 1: Protect originals and add a reproducible converter

**Files:**
- Create: `scripts/convert-real-shoot-mobile.ps1`
- Modify: `tests/site-smoke.mjs`

**Interfaces:**
- Consumes: a source directory containing the 19 current MP4 basenames and an empty or existing output directory.
- Produces: 19 H.264 MP4 files in the output directory with identical basenames.

- [ ] **Step 1: Protect the HEVC state**

Run:

```powershell
git tag -a real-shoot-hevc-originals-v1 908afb6e42d9d99dc3acd785d4c200c673121c3b -m "Original HEVC real-shoot portfolio videos"
git push origin real-shoot-hevc-originals-v1
```

Expected: the tag resolves to the published commit containing all 19 HEVC files.

- [ ] **Step 2: Add failing codec assertions**

Extend the real-shoot loop in `tests/site-smoke.mjs` so FFprobe asserts:

```js
assert.equal(metadata.streams?.find((stream) => stream.codec_type === "video")?.codec_name, "h264");
assert.equal(metadata.streams?.find((stream) => stream.codec_type === "video")?.pix_fmt, "yuv420p");
assert.ok(metadata.streams?.find((stream) => stream.codec_type === "video")?.width <= 1080);
assert.equal(metadata.streams?.find((stream) => stream.codec_type === "audio")?.codec_name, "aac");
```

The FFprobe call must request `stream=codec_type,codec_name,pix_fmt,width,height` and `format=duration`.

- [ ] **Step 3: Run the test and confirm it fails on HEVC**

Run:

```powershell
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tests/site-smoke.mjs
```

Expected: FAIL because the current files report `hevc` rather than `h264`.

- [ ] **Step 4: Add the converter script**

Create `scripts/convert-real-shoot-mobile.ps1` with mandatory `SourceDirectory` and `OutputDirectory` parameters. For each MP4, invoke:

```powershell
ffmpeg -hide_banner -loglevel error -i $source -map 0:v:0 -map 0:a:0 `
  -vf "scale='min(1080,iw)':-2:flags=lanczos" `
  -c:v libx264 -preset slow -crf 18 -profile:v high -level:v 4.1 -pix_fmt yuv420p `
  -c:a aac -b:a 160k -movflags +faststart -y $destination
```

The script must stop on any FFmpeg failure and print one completion line per basename.

- [ ] **Step 5: Commit the test and script**

```powershell
git add scripts/convert-real-shoot-mobile.ps1 tests/site-smoke.mjs
git commit -m "test: define Android video compatibility requirements"
```

### Task 2: Convert and validate all 19 derivatives

**Files:**
- Generate outside Git: `outputs/real-shoot-mobile-h264/*.mp4`

**Interfaces:**
- Consumes: the 19 current HEVC files in `assets/works/real-shoot-gallery`.
- Produces: a validated 19-file H.264 set ready for atomic replacement.

- [ ] **Step 1: Run the converter**

```powershell
& scripts/convert-real-shoot-mobile.ps1 `
  -SourceDirectory 'assets/works/real-shoot-gallery' `
  -OutputDirectory 'E:\codex测试作品\种草类\模特遮脸\codex复刻视频\outputs\real-shoot-mobile-h264'
```

Expected: 19 completion lines and exit code 0.

- [ ] **Step 2: Validate count, names, codecs, dimensions, audio, and duration**

For each basename, compare source and output with FFprobe. Fail when the output is not H.264/yuv420p/AAC, width exceeds 1080, height exceeds 1920, or absolute duration delta exceeds 0.1 seconds.

Expected: 19 validated rows and zero failures.

- [ ] **Step 3: Check final site-size projection**

Calculate current non-Git site bytes minus the 19 HEVC file bytes plus the 19 output bytes.

Expected: projected site size is below 1,000,000,000 bytes.

### Task 3: Replace active playback files and pass tests

**Files:**
- Replace: `assets/works/real-shoot-gallery/*.mp4`
- Test: `tests/site-smoke.mjs`

**Interfaces:**
- Consumes: the validated output set from Task 2.
- Produces: an unchanged site data model whose 19 video paths now resolve to H.264 copies.

- [ ] **Step 1: Copy validated outputs over the active playback files**

Use `Copy-Item -LiteralPath` for each exact basename; do not rename, delete, or change any poster or data file.

- [ ] **Step 2: Run codec and site smoke tests**

```powershell
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --check script.js
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --check site-content.js
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tests/site-smoke.mjs
git diff --check
```

Expected: all commands pass; portfolio counts remain 19 real-shoot works and 16 records.

- [ ] **Step 3: Commit the compatible playback set**

```powershell
git add assets/works/real-shoot-gallery tests/site-smoke.mjs scripts/convert-real-shoot-mobile.ps1
git commit -m "fix: support Android playback for real-shoot videos"
```

### Task 4: Publish and verify the live site

**Files:**
- No additional source changes unless verification finds a reproducible defect.

**Interfaces:**
- Consumes: the tested compatibility commit.
- Produces: a GitHub Pages deployment with publicly streamable H.264 real-shoot videos.

- [ ] **Step 1: Push the working branch and update `main`**

```powershell
git push origin codex/portfolio-upload
git push origin codex/portfolio-upload:main
```

If the second push is interrupted after the branch push succeeds, update the `main` Git reference to the same commit through the authenticated GitHub API and verify both SHA values match.

- [ ] **Step 2: Wait for Pages status `built`**

Poll `repos/yhj28780-hash/yhj28780-hash.github.io/pages` at 10-second intervals for up to three minutes.

- [ ] **Step 3: Verify public delivery**

Check at least the first four prioritized videos and one later video:

- HTTP 200 response.
- `Content-Type` is `video/mp4`.
- `Accept-Ranges` includes `bytes` or a range request returns HTTP 206.
- Downloaded headers/metadata identify H.264 video and AAC audio.

- [ ] **Step 4: Verify site behavior and mappings**

Confirm public `site-content.js` still contains 19 real-shoot works, 16 data records, and the prioritized file order `X69X014`, `Q64Z002`, `Q65E004`, `Q65Z002`. Confirm no video is fetched before the user opens a work card.

- [ ] **Step 5: Request Android acceptance check**

Provide a cache-busted public URL and ask the user to test one first-row video and one “more” video in both Android WeChat and their Android browser.
