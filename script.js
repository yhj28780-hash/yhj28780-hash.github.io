const works = window.PORTFOLIO_WORKS || [];
const categoryLabels = window.PORTFOLIO_CATEGORY_LABELS || {};
const douyinMetrics = window.DOUYIN_METRICS;
const workGrid = document.querySelector("#work-grid");
const douyinMetric = document.querySelector("#douyin-metric");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const worksToggle = document.querySelector("#works-toggle");
const dialog = document.querySelector("#work-dialog");
const dialogVideo = document.querySelector("#dialog-video");
const dialogPoster = document.querySelector("#dialog-poster");
const dialogPlaceholder = document.querySelector("#dialog-placeholder");
const dialogCategory = document.querySelector("#dialog-category");
const dialogTitle = document.querySelector("#dialog-title");
const dialogSummary = document.querySelector("#dialog-summary");
const dialogDetails = document.querySelector("#dialog-details");
const dialogClose = document.querySelector(".dialog-close");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobileMenuMedia = window.matchMedia("(max-width: 820px)");
const INITIAL_VISIBLE_WORKS = 6;
let activeCategory = "ai-batch";
let expandedCategory = null;

function createWorkCard(work, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `work-card tone-${work.tone}`;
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

  const role = document.createElement("span");
  role.textContent = work.category === "ai-batch" ? work.metrics : work.role;

  if (work.category === "ai-batch") {
    role.classList.add("work-result");
  }

  meta.append(number, title, role);
  button.append(artwork, status, meta);
  button.addEventListener("click", () => openWork(work.id));
  return button;
}

function updateWorksToggle(category, total) {
  if (!worksToggle) return;
  const expanded = expandedCategory === category;
  worksToggle.hidden = total <= INITIAL_VISIBLE_WORKS;
  worksToggle.textContent = expanded ? "收起作品" : `查看更多作品（共 ${total} 个）`;
  worksToggle.setAttribute("aria-expanded", String(expanded));
}

function renderWorks(category) {
  if (!workGrid) return;
  activeCategory = category;
  const selectedWorks = works.filter((work) => work.category === category);
  const expanded = expandedCategory === category;
  const visibleWorks = expanded ? selectedWorks : selectedWorks.slice(0, INITIAL_VISIBLE_WORKS);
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
  appendDetail("我的角色", work.role);
  appendDetail("结果数据", work.metrics);
  if (work.sku) appendDetail("款号", work.sku);
  if (work.platform || work.publishedAt) {
    appendDetail("发布记录", [work.platform, work.publishedAt].filter(Boolean).join(" · "));
  }
  if (work.evidenceNote) appendDetail("数据说明", work.evidenceNote);

  dialogPoster.hidden = true;
  dialogPoster.removeAttribute("src");
  dialogVideo.hidden = true;
  dialogVideo.removeAttribute("src");
  dialogVideo.preload = "none";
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

document.querySelectorAll(".compare-panel").forEach((button) => {
  button.addEventListener("click", () => openWork("ai-recreation-01"));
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
  }, { threshold: 0.14 });
  revealElements.forEach((element) => observer.observe(element));
}

renderWorks("ai-batch");
