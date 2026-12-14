import { relativeTime } from "../utils/relative-time";

type Origin = { x: number; y: number };

type ThemeTransition = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type ThemeDocument = Document & {
  startViewTransition?: (update: () => void) => ThemeTransition;
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Lucian UX/UI Prompt #219 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#219
   主题：圆形揭幕 */
function applyTheme(dark: boolean, origin?: Origin) {
  const root = document.documentElement;
  const commit = () => root.classList.toggle("dark", dark);

  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // 隐私模式下可能无法写入，忽略即可
  }

  document
    .querySelectorAll<HTMLElement>("[data-theme-toggle]")
    .forEach((toggle) => toggle.setAttribute("aria-pressed", String(dark)));

  const startViewTransition = (document as ThemeDocument).startViewTransition;
  if (!origin || reduceMotion.matches || !startViewTransition) {
    commit();
    return;
  }

  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y)
  );

  root.classList.add("is-theme-changing");
  const transition = startViewTransition.call(document, commit);

  transition.ready
    .then(() => {
      root.animate(
        [
          { clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` },
          { clipPath: `circle(${radius}px at ${origin.x}px ${origin.y}px)` },
        ],
        {
          duration: 700,
          easing: "cubic-bezier(.65,0,.35,1)",
          pseudoElement: "::view-transition-new(root)",
        } as KeyframeAnimationOptions
      );
    })
    .catch(() => {
      // 浏览器不支持伪元素动画时，主题已经切换完成
    })
    .finally(() => {
      transition.finished.finally(() => root.classList.remove("is-theme-changing"));
    });
}

/* Lucian UX/UI Prompt #343 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#343
   回到顶部：进度环 + 火箭 */
function updateBackTop() {
  const button = document.querySelector<HTMLButtonElement>("[data-back-to-top]");
  if (!button) return;
  const ring = button.querySelector<SVGCircleElement>("[data-back-top-ring]");
  const circumference = 2 * Math.PI * 24;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

  if (ring) {
    ring.style.strokeDasharray = String(circumference);
    ring.style.strokeDashoffset = String(circumference * (1 - progress));
  }
  button.classList.toggle("is-shown", window.scrollY > 420);
}

function scrollToTop() {
  const root = document.documentElement;
  const from = window.scrollY;
  if (from <= 0) return;

  if (reduceMotion.matches) {
    window.scrollTo(0, 0);
    return;
  }

  const start = performance.now();
  const duration = 900;

  const step = (now: number) => {
    const k = Math.min(1, Math.max(0, (now - start) / duration));
    const eased = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    window.scrollTo(0, from * (1 - eased));
    if (k < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
  root.classList.add("is-scrolling-top");
  window.setTimeout(() => root.classList.remove("is-scrolling-top"), duration + 250);
}

/* Lucian UX/UI Prompt #008 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#008
   代码复制：图标翻转 + 光带扫过 */
function decorateCodeBlocks() {
  document.querySelectorAll<HTMLPreElement>(".prose pre:not([data-code-ready])").forEach((pre) => {
    pre.dataset.codeReady = "1";

    const code = pre.querySelector("code");
    const language =
      pre.getAttribute("data-language") ||
      code?.className.match(/language-([\w-]+)/)?.[1] ||
      "code";

    const label = document.createElement("span");
    label.className = "code-label";
    label.textContent = language;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "code-copy";
    button.dataset.copyCode = "";
    button.dataset.label = "复制";
    button.setAttribute("aria-label", "复制代码");
    button.innerHTML =
      '<svg class="code-copy-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/></svg>' +
      '<svg class="code-ok-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12.5l4.2 4.2L18.5 8"/></svg>';

    pre.prepend(label);
    pre.append(button);
  });
}

function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(() => {});
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  try {
    document.execCommand("copy");
  } catch {
    // 忽略复制失败
  }
  area.remove();
}

function handleCopy(button: HTMLButtonElement) {
  const pre = button.closest("pre");
  const code = pre?.querySelector("code");
  if (!pre || !code) return;

  copyText(code.textContent ?? "");
  pre.classList.remove("is-copied");
  void pre.offsetWidth;
  pre.classList.add("is-copied");
  button.dataset.label = "已复制";
  button.setAttribute("aria-label", "已复制");

  window.setTimeout(() => {
    if (!pre.isConnected) return;
    pre.classList.remove("is-copied");
    button.dataset.label = "复制";
    button.setAttribute("aria-label", "复制代码");
  }, 1800);
}

/* ---------- 滚动入场 ---------- */
let revealObserver: IntersectionObserver | null = null;

function observeReveals() {
  const items = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")];
  if (items.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  revealObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        revealObserver?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
  );

  items.forEach((item) => revealObserver?.observe(item));
}

/* ---------- 相对时间与本地时钟 ---------- */
function updateRelativeTimes() {
  document.querySelectorAll<HTMLTimeElement>("time[data-relative-time]").forEach((el) => {
    const iso = el.getAttribute("datetime");
    if (!iso) return;
    const time = Date.parse(iso);
    if (!Number.isNaN(time)) el.textContent = relativeTime(new Date(time));
  });
}

function syncThemeButton() {
  const dark = document.documentElement.classList.contains("dark");
  document
    .querySelectorAll<HTMLElement>("[data-theme-toggle]")
    .forEach((toggle) => toggle.setAttribute("aria-pressed", String(dark)));
}

function updateLocalClocks() {
  const now = new Date();
  const text = new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);
  document.querySelectorAll<HTMLElement>("[data-local-time]").forEach((el) => {
    el.textContent = text;
  });
}

/* ---------- 页面级初始化 ---------- */
function pageInit() {
  decorateCodeBlocks();
  observeReveals();
  updateRelativeTimes();
  updateLocalClocks();
  updateBackTop();
  syncThemeButton();
}

declare global {
  interface Window {
    __wblogUI?: boolean;
  }
}

if (!window.__wblogUI) {
  window.__wblogUI = true;

  document.addEventListener("click", (event) => {
    const target = event.target as Element | null;

    const themeButton = target?.closest<HTMLElement>("[data-theme-toggle]");
    if (themeButton) {
      const rect = themeButton.getBoundingClientRect();
      const dark = !document.documentElement.classList.contains("dark");
      applyTheme(dark, {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
      return;
    }

    const copyButton = target?.closest<HTMLButtonElement>("[data-copy-code]");
    if (copyButton) {
      handleCopy(copyButton);
      return;
    }

    const backTop = target?.closest<HTMLButtonElement>("[data-back-to-top]");
    if (backTop) {
      const rocket = backTop.querySelector<SVGGElement>("[data-rocket]");
      if (rocket && !reduceMotion.matches && rocket.animate) {
        rocket.animate(
          [
            { transform: "none" },
            { transform: "translateY(4px)", offset: 0.15 },
            { transform: "translateY(-260px)" },
          ],
          { duration: 900, easing: "cubic-bezier(.6,0,.8,.4)" }
        );
      }
      backTop.classList.add("is-flying");
      window.setTimeout(() => backTop.classList.remove("is-flying"), 1100);
      scrollToTop();
      return;
    }

    const menuButton = target?.closest<HTMLButtonElement>("[data-menu-toggle]");
    if (menuButton) {
      const nav = document.getElementById(menuButton.getAttribute("aria-controls") ?? "");
      if (!nav) return;
      const isHidden = nav.classList.toggle("hidden");
      menuButton.setAttribute("aria-expanded", String(!isHidden));
      menuButton.setAttribute("aria-label", isHidden ? "打开导航菜单" : "关闭导航菜单");
      return;
    }

    if (target?.closest("#mobile-nav a")) {
      const menu = document.getElementById("mobile-nav");
      const button = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
      menu?.classList.add("hidden");
      button?.setAttribute("aria-expanded", "false");
      button?.setAttribute("aria-label", "打开导航菜单");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const nav = document.getElementById("mobile-nav");
      const button = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
      if (nav && !nav.classList.contains("hidden")) {
        nav.classList.add("hidden");
        button?.setAttribute("aria-expanded", "false");
        button?.setAttribute("aria-label", "打开导航菜单");
        button?.focus();
      }
    }
  });

  let scrollFrame = 0;
  const onScroll = () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      updateBackTop();
      const header = document.querySelector<HTMLElement>("[data-site-header]");
      header?.classList.toggle("is-scrolled", window.scrollY > 8);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("theme");
    } catch {
      // 忽略读取失败
    }
    if (!stored) {
      document.documentElement.classList.toggle("dark", event.matches);
      syncThemeButton();
    }
  });

  document.addEventListener("astro:before-swap", () => {
    revealObserver?.disconnect();
    revealObserver = null;
  });

  window.setInterval(() => {
    updateRelativeTimes();
    updateLocalClocks();
  }, 30_000);
}

document.addEventListener("astro:page-load", pageInit);
pageInit();
