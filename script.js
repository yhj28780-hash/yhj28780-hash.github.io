const works = window.PORTFOLIO_WORKS || [];
const comparisons = window.RECREATION_COMPARISONS || [];
const realShootMetrics = window.REAL_SHOOT_METRICS || [];
const categoryLabels = window.PORTFOLIO_CATEGORY_LABELS || {};
const douyinMetrics = window.DOUYIN_METRICS;
const workGrid = document.querySelector("#work-grid");
const douyinMetric = document.querySelector("#douyin-metric");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const worksToggle = document.querySelector("#works-toggle");
const realShootProof = document.querySelector("#real-shoot-proof");
const realShootMetricsGrid = document.querySelector("#real-shoot-metrics-grid");
const dialog = document.querySelector("#work-dialog");
const dialogVideo = document.querySelector("#dialog-video");
const dialogVideoActions = document.querySelector("#dialog-video-actions");
const dialogVideoFallback = document.querySelector("#dialog-video-fallback");
const dialogVideoError = document.querySelector("#dialog-video-error");
const dialogPoster = document.querySelector("#dialog-poster");
const dialogPlaceholder = document.querySelector("#dialog-placeholder");
const dialogCategory = document.querySelector("#dialog-category");
const dialogTitle = document.querySelector("#dialog-title");
const dialogSummary = document.querySelector("#dialog-summary");
const dialogDetails = document.querySelector("#dialog-details");
const dialogClose = document.querySelector(".dialog-close");
const compareGrid = document.querySelector("#compare-grid");
const compareDialog = document.querySelector("#compare-dialog");
const compareDialogClose = document.querySelector(".compare-dialog-close");
const compareDialogTitle = document.querySelector("#compare-dialog-title");
const compareVideo = document.querySelector("#compare-video");
const compareModeButtons = [...document.querySelectorAll("[data-compare-mode]")];
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const resumeTriggers = [...document.querySelectorAll("[data-resume-open]")];
const resumeDialog = document.querySelector("#resume-dialog");
const resumeDialogClose = document.querySelector(".resume-dialog-close");
const wechatDialog = document.querySelector("#wechat-dialog");
const wechatOpeners = [...document.querySelectorAll("[data-wechat-open]")];
const wechatDialogClose = document.querySelector(".wechat-dialog-close");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobileMenuMedia = window.matchMedia("(max-width: 820px)");
const INITIAL_VISIBLE_WORKS = 6;
let activeCategory = "real-shoot";
let expandedCategory = null;
let activeComparison = null;
let lastResumeTrigger = null;
let lastWechatTrigger = null;

function createWorkCard(work, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `work-card tone-${work.tone}`;
  const hasProof = work.category === "ai-batch" || Number.isFinite(work.clicks);
  if (work.category === "ai-batch") button.classList.add("work-card--featured");
  if (hasProof) button.classList.add("work-card--proof");
  button.dataset.workId = work.id;
  button.setAttribute("aria-label", `查看${work.title}`);

  const artwork = document.createElement("span");
  artwork.className = "work-artwork";
  artwork.setAttribute("aria-hidden", "true");
  if (work.poster) {
    artwork.style.backgroundImage = `url("${work.poster}")`;
    artwork.classList.add("has-poster");
  }

  const status = document.createElement("span");
  status.className = "work-status";
  status.textContent = work.resultTag || (work.video ? "播放作品" : "查看案例");

  const meta = document.createElement("span");
  meta.className = "work-meta";

  const number = document.createElement("small");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("strong");
  title.textContent = work.title;

  if (hasProof) {
    number.textContent = work.category === "ai-batch"
      ? `AI CASE ${String(index + 1).padStart(2, "0")} · ${work.sku}`
      : `${work.quarter} CASE ${String(index + 1).padStart(2, "0")} · ${work.sku}`;
    const proof = document.createElement("span");
    proof.className = "work-proof";
    const proofItems = work.category === "ai-batch"
      ? [
          [Number(work.plays).toLocaleString("zh-CN"), "播放"],
          [work.completionRate, "完播率"],
          [String(work.salesCount), "成交人数"],
          [`¥${Number(work.salesAmount).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, "成交金额"],
        ]
      : [
          [Number(work.clicks).toLocaleString("zh-CN"), "点击量（曝光 UV）"],
          [`¥${Number(work.salesAmount).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, "销售额"],
        ];
    proofItems.forEach(([value, label]) => {
      const item = document.createElement("span");
      const metricValue = document.createElement("b");
      const metricLabel = document.createElement("em");
      metricValue.textContent = value;
      metricLabel.textContent = label;
      item.append(metricValue, metricLabel);
      proof.append(item);
    });
    meta.append(number, title, proof);
  } else {
    const role = document.createElement("span");
    role.textContent = work.role;
    meta.append(number, title, role);
  }
  button.append(artwork, status, meta);
  button.addEventListener("click", () => openWork(work.id));
  return button;
}

function updateWorksToggle(category, total) {
  if (!worksToggle) return;
  const expanded = expandedCategory === category;
  worksToggle.hidden = mobileMenuMedia.matches || total <= INITIAL_VISIBLE_WORKS;
  worksToggle.textContent = expanded ? "收起作品" : `查看更多作品（共 ${total} 个）`;
  worksToggle.setAttribute("aria-expanded", String(expanded));
}

function renderRealShootMetrics(visible) {
  if (!realShootProof || !realShootMetricsGrid) return;
  realShootProof.hidden = !visible;
  if (!visible || realShootMetricsGrid.childElementCount) return;
  const cards = realShootMetrics.map((item) => {
    const card = document.createElement("article");
    card.className = "real-shoot-metric-card";
    const head = document.createElement("p");
    const sku = document.createElement("strong");
    sku.textContent = item.sku;
    const rank = document.createElement("span");
    rank.textContent = `${item.quarter} · 销售 TOP ${item.rank}`;
    head.append(sku, rank);

    const proof = document.createElement("div");
    const values = [
      [Number(item.clicks).toLocaleString("zh-CN"), "点击量（曝光 UV）"],
      [`¥${Number(item.salesAmount).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, "销售额"],
    ];
    values.forEach(([value, label]) => {
      const metric = document.createElement("p");
      const metricValue = document.createElement("b");
      const metricLabel = document.createElement("span");
      metricValue.textContent = value;
      metricLabel.textContent = label;
      metric.append(metricValue, metricLabel);
      proof.append(metric);
    });
    card.append(head, proof);
    return card;
  });
  realShootMetricsGrid.replaceChildren(...cards);
}

function renderWorks(category) {
  if (!workGrid) return;
  activeCategory = category;
  const selectedWorks = works.filter((work) => work.category === category);
  workGrid.classList.toggle("work-grid--batch", category === "ai-batch");
  workGrid.classList.toggle("work-grid--real", category === "real-shoot");
  renderRealShootMetrics(category === "real-shoot");
  const expanded = expandedCategory === category;
  const visibleWorks = expanded || mobileMenuMedia.matches
    ? selectedWorks
    : selectedWorks.slice(0, INITIAL_VISIBLE_WORKS);
  workGrid.replaceChildren(...visibleWorks.map(createWorkCard));
  updateWorksToggle(category, selectedWorks.length);
}

function appendDetail(term, description) {
  const wrapper = document.createElement("div");
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = term;
  dd.textContent = description;
  wrapper.append(dt, dd);
  dialogDetails.append(wrapper);
}

function openWork(workId) {
  const work = works.find((item) => item.id === workId);
  if (!work || !dialog) return;

  dialogCategory.textContent = categoryLabels[work.category] || "精选作品";
  dialogTitle.textContent = work.title;
  dialogSummary.textContent = work.summary;
  dialogDetails.replaceChildren();
  if (work.role) appendDetail("我的角色", work.role);
  if (work.metrics) appendDetail("结果数据", work.metrics);
  if (work.sku) appendDetail("款号", work.sku);
  if (work.platform || work.publishedAt) {
    appendDetail("发布记录", [work.platform, work.publishedAt].filter(Boolean).join(" · "));
  }
  if (work.quarter || work.rank) {
    appendDetail("季度排名", [work.quarter, work.rank ? `销售 TOP ${work.rank}` : ""].filter(Boolean).join(" · "));
  }
  if (work.evidenceNote) appendDetail("数据说明", work.evidenceNote);

  dialogPoster.hidden = true;
  dialogPoster.removeAttribute("src");
  dialogVideo.hidden = true;
  dialogVideo.removeAttribute("src");
  dialogVideo.preload = "none";
  dialogVideoActions.hidden = true;
  dialogVideoFallback.removeAttribute("href");
  dialogVideoError.hidden = true;
  dialogPlaceholder.hidden = Boolean(work.poster || work.video);

  if (work.poster) {
    dialogPoster.src = work.poster;
    dialogPoster.alt = `${work.title}封面`;
    dialogPoster.hidden = false;
  }
  if (work.video) {
    dialogVideo.src = work.video;
    dialogVideo.poster = work.poster;
    dialogVideo.hidden = false;
    dialogVideoActions.hidden = false;
    dialogVideoFallback.href = work.video;
    dialogPoster.hidden = true;
  }

  dialog.showModal();
}

function resetDialogMedia() {
  dialogVideo.pause();
  dialogVideo.removeAttribute("src");
  dialogVideo.removeAttribute("poster");
  dialogVideo.load();
  dialogVideo.hidden = true;
  dialogVideoActions.hidden = true;
  dialogVideoFallback.removeAttribute("href");
  dialogVideoError.hidden = true;
  dialogPoster.removeAttribute("src");
  dialogPoster.hidden = true;
  dialogPlaceholder.hidden = false;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    expandedCategory = null;
    renderWorks(button.dataset.filter);
  });
});

worksToggle?.addEventListener("click", () => {
  expandedCategory = expandedCategory === activeCategory ? null : activeCategory;
  renderWorks(activeCategory);
});

dialogClose?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("close", resetDialogMedia);
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

function createComparePanel(pair, mode) {
  const isSource = mode === "source";
  const button = document.createElement("button");
  button.type = "button";
  button.className = `compare-panel${isSource ? "" : " compare-result"}`;
  button.style.backgroundImage = `linear-gradient(180deg, rgba(7,10,12,.04), rgba(7,10,12,.48)), url("${isSource ? pair.sourcePoster : pair.recreationPoster}")`;
  button.setAttribute("aria-label", `${pair.title}：${isSource ? "原始视频" : "AI复刻视频"}`);

  const label = document.createElement("span");
  label.textContent = isSource ? "原始视频" : "AI复刻视频";
  const play = document.createElement("b");
  play.setAttribute("aria-hidden", "true");
  play.textContent = "▶";
  const caption = document.createElement("em");
  caption.textContent = isSource ? "查看原始视频" : "查看复刻成片";
  button.append(label, play, caption);
  button.addEventListener("click", () => openComparison(pair, mode));
  return button;
}

dialogVideo?.addEventListener("loadeddata", () => {
  dialogVideoError.hidden = true;
});

dialogVideo?.addEventListener("error", () => {
  dialogVideoError.hidden = false;
  dialogVideoActions.hidden = false;
});

function renderComparisons() {
  if (!compareGrid) return;
  const cards = comparisons.map((pair, index) => {
    const article = document.createElement("article");
    article.className = "compare-card";
    const heading = document.createElement("p");
    heading.innerHTML = `<small>${String(index + 1).padStart(2, "0")}</small><strong>${pair.title}</strong>`;
    const media = document.createElement("div");
    media.className = "compare-stage";
    media.append(createComparePanel(pair, "source"), createComparePanel(pair, "recreation"));
    article.append(heading, media);
    return article;
  });
  compareGrid.replaceChildren(...cards);
}

function switchComparison(mode) {
  if (!activeComparison || !compareVideo) return;
  const isSource = mode === "source";
  compareVideo.pause();
  compareVideo.src = isSource ? activeComparison.sourceVideo : activeComparison.recreationVideo;
  compareVideo.poster = isSource ? activeComparison.sourcePoster : activeComparison.recreationPoster;
  compareVideo.preload = "none";
  compareVideo.load();
  compareModeButtons.forEach((button) => {
    const active = button.dataset.compareMode === mode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function openComparison(pair, mode = "source") {
  if (!compareDialog) return;
  activeComparison = pair;
  compareDialogTitle.textContent = pair.title;
  switchComparison(mode);
  compareDialog.showModal();
}

function resetComparison() {
  if (!compareVideo) return;
  compareVideo.pause();
  compareVideo.removeAttribute("src");
  compareVideo.removeAttribute("poster");
  compareVideo.load();
  activeComparison = null;
}

compareModeButtons.forEach((button) => {
  button.addEventListener("click", () => switchComparison(button.dataset.compareMode));
});
compareDialogClose?.addEventListener("click", () => compareDialog.close());
compareDialog?.addEventListener("close", resetComparison);
compareDialog?.addEventListener("click", (event) => {
  if (event.target === compareDialog) compareDialog.close();
});

if (douyinMetric && douyinMetrics?.text) {
  const label = douyinMetrics.label || "抖音表现";
  const heading = document.createElement("strong");
  heading.textContent = `${label}：`;
  douyinMetric.replaceChildren(heading, document.createTextNode(douyinMetrics.text));
  douyinMetric.hidden = false;
}

function closeMobileMenu() {
  menuToggle?.setAttribute("aria-expanded", "false");
  siteNav?.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

function openResumePreview(trigger) {
  if (!resumeDialog?.showModal) return false;
  lastResumeTrigger = trigger;
  closeMobileMenu();
  document.body.classList.add("resume-preview-open");
  resumeDialog.showModal();
  resumeDialogClose?.focus();
  return true;
}

function closeResumePreview() {
  if (resumeDialog?.open) resumeDialog.close();
}

resumeTriggers.forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    if (openResumePreview(trigger)) event.preventDefault();
  });
});

resumeDialogClose?.addEventListener("click", closeResumePreview);
resumeDialog?.addEventListener("click", (event) => {
  if (event.target === resumeDialog) closeResumePreview();
});
resumeDialog?.addEventListener("close", () => {
  document.body.classList.remove("resume-preview-open");
  lastResumeTrigger?.focus();
});

function openWechatDialog(event) {
  event?.preventDefault();
  if (!wechatDialog) return;
  lastWechatTrigger = event?.currentTarget || null;
  closeMobileMenu();
  if (typeof wechatDialog.showModal === "function") wechatDialog.showModal();
  else wechatDialog.setAttribute("open", "");
  wechatDialogClose?.focus();
}

function closeWechatDialog() {
  if (!wechatDialog) return;
  if (typeof wechatDialog.close === "function" && wechatDialog.open) wechatDialog.close();
  else wechatDialog.removeAttribute("open");
}

wechatOpeners.forEach((opener) => opener.addEventListener("click", openWechatDialog));
wechatDialogClose?.addEventListener("click", closeWechatDialog);
wechatDialog?.addEventListener("click", (event) => {
  if (event.target === wechatDialog) closeWechatDialog();
});
wechatDialog?.addEventListener("close", () => lastWechatTrigger?.focus());

menuToggle?.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  siteNav.classList.toggle("is-open", !open);
  document.body.classList.toggle("menu-open", !open);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

mobileMenuMedia.addEventListener("change", (event) => {
  if (!event.matches) closeMobileMenu();
});

const revealElements = [...document.querySelectorAll(".reveal")];
if (reducedMotion.matches || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.01 });
  revealElements.forEach((element) => observer.observe(element));
}

renderComparisons();
renderWorks("real-shoot");
