const palettes = {
  coral: [
    ["#FB8669", "#D6524E"], ["#FC9A82", "#DA5341"], ["#FC9B83", "#C63936"],
    ["#FB8669", "#D6524E"], ["#FF8050", "#F88262"], ["#FEA088", "#DF6258"],
    ["#FF8050", "#DF5D47"], ["#FE8969", "#CF473D"], ["#FC9B83", "#DF5D47"],
    ["#FE8969", "#C73B36"], ["#FF7E4E", "#DD5945"], ["#FE8B6E", "#BD3437"],
    ["#FEA189", "#D24B49"], ["#FE8867", "#F36A45"], ["#FC9A82", "#DA5341"],
    ["#FEA088", "#C13131"], ["#FFA38B", "#B0233B"],
  ],
  mint: [
    ["#BCE8DB", "#64B3A3"], ["#D1F0E5", "#8BC4B4"], ["#B5E0D1", "#77AFA2"],
    ["#C7EBDF", "#70B4A5"], ["#DBF3EA", "#95C9AF"], ["#BFE5D9", "#5FA69A"],
    ["#BBE6DE", "#83BEAF"], ["#CEEDE3", "#62AF9E"], ["#AEE0D4", "#70B7AC"],
  ],
  mistBlue: [
    ["#CADFEF", "#7FA4C2"], ["#D6E5F2", "#97B5CB"], ["#C2D9EB", "#7E9FBC"],
    ["#DAE9F2", "#8DADCA"], ["#BCD5E9", "#749AB9"], ["#D5E3F0", "#9CB6D0"],
    ["#C4DCEB", "#81A6C0"], ["#D5E8F2", "#8CAAAC"], ["#C9DFF0", "#83A7CD"],
  ],
  apricot: [
    ["#F9DBBE", "#E4A478"], ["#FDE4CC", "#EFB795"], ["#F7D2B3", "#DD986F"],
    ["#FADEC7", "#EDAF8C"], ["#F9D4B3", "#E6A276"], ["#FDE9D3", "#F0C09B"],
    ["#F8DABD", "#DDA384"], ["#FCE3CC", "#E9AE8B"], ["#F9D6BE", "#E9A17D"],
  ],
  grayViolet: [
    ["#DCD5E7", "#AAA0BF"], ["#E5DDEB", "#B5A9C5"], ["#D1CBDF", "#9891AE"],
    ["#DFD8E9", "#A79DBB"], ["#D6CDDF", "#A297B3"], ["#E6DFEB", "#B6AAC1"],
    ["#D4D0E0", "#9D96B2"], ["#E1D8E7", "#A69AB8"], ["#D7CEE2", "#9E93B3"],
  ],
  grape: [
    ["#C5A1D8", "#4F267E"], ["#CFACDF", "#673D91"], ["#BB97D1", "#583087"],
    ["#CCACDD", "#70479A"], ["#C09CD5", "#5C348F"], ["#D2B4E3", "#8159A6"],
    ["#BD9BD4", "#592F89"], ["#CAA6DC", "#623690"], ["#C4A1D9", "#502780"],
  ],
};

const waveTints = { coral: "#FFF1E8", grape: "#FFFFFF" };
const isMobile = () => window.matchMedia("(max-width: 1023px)").matches;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const sectionActions = ["friday", "tickets", "sunday", "data-platform", "saturday"];
const desktopStripeCount = palettes.coral.length;
const desktopPanelColumns = desktopStripeCount - 1 - sectionActions.length;
const previewSizes = `(max-width: 1023px) 100vw, ${Math.ceil(100 * desktopPanelColumns / desktopStripeCount)}vw`;
const slideDuration = 820;
const slideEasing = "cubic-bezier(0.54, 0.06, 0.23, 1)";
const riseEasing = "cubic-bezier(0.24, 0.76, 0.28, 1)";
const portfolioSections = {
  friday: {
    pageRanges: [[4, 15]], palette: "mint",
    title: "Crspy AI 会议与对话",
    context: "vibe coding & AI创业公司",
    brief: "知识工作者的会议资料分散，纪要也常停在记录阶段。这个案例梳理了从会议采集、确认到后续执行的工作流程。",
    focus: "低干扰记录、纪要核验与会后任务流转。",
    deliverable: "录音与转写、可回溯纪要、待办确认及对话衔接方案。",
  },
  tickets: {
    pageRanges: [[16, 24]],
    palette: "mistBlue",
    title: "巨懂车智能客服",
    context: "To B & 字节项目",
    brief: "汽车商家的私信咨询分散在不同通路，接待、分流和线索跟进容易断开。项目从零梳理客服链路，覆盖私信与电商服务场景。",
    focus: "统一会话结构、接待分流与机器人和人工协作。",
    deliverable: "客服工作台、会话分配、沉默客户挽留与配置界面。",
    pageSizes: { 20: [1920, 2262], 24: [1920, 2144] },
  },
  sunday: {
    pageRanges: [[4, 15]],
    palette: "apricot",
    title: "巨懂车发文场景",
    context: "To B & 字节项目",
    brief: "经销商有持续发文的需求，但入口难找、操作路径长，内容发布也缺少指导。这个案例围绕发文效率和内容质量重构流程。",
    focus: "前置发文入口，梳理编辑与草稿的操作路径，并加入内容诊断。",
    deliverable: "新版发文入口、编辑流程、诊断助手和草稿箱方案。",
    directory: "publishing-portfolio",
    defaultSize: [3840, 2160],
    pageSizes: { 11: [3840, 4320], 12: [3840, 4208] },
  },
  "data-platform": {
    pageRanges: [[25, 33]],
    palette: "grayViolet",
    title: "巨懂车数据平台",
    context: "To B & 字节项目",
    brief: "商家的经营数据分散，缺少观察整体趋势和定位问题的入口。项目将经营概览与诊断建议组织到同一套阅读路径中。",
    focus: "按全局概览、经营场景、专项诊断分层组织信息。",
    deliverable: "经营数据展示、诊断模块和可复用的界面组件。",
    pageSizes: {
      25: [1920, 1442], 26: [1920, 1156], 27: [1920, 2160],
      28: [1920, 1787], 29: [1920, 1653], 30: [1920, 1458],
    },
  },
  saturday: {
    pageRanges: [[34, 37], [31, 33]],
    palette: "grape",
    title: "AIGC 探索与应用",
    brief: "企业端首页需要在物流、生产和园区三个场景中呈现统一的视觉风格。这个案例探索用生成式工具辅助制作三维场景，并收录其他组件设计。",
    focus: "统一场景的材质、光线、透视与品牌色调。",
    deliverable: "工业场景主视觉、三维图标与组件规范示例。",
    pageSizes: { 35: [1920, 3005], 36: [1918, 4070], 37: [1920, 5863] },
  },
};
const navigationLabels = {
  home: "首页",
  menu: "目录",
  friday: "AI会议与对话",
  saturday: "AIGC 和其他",
  sunday: "发文场景重构",
  "data-platform": "数据平台",
  tickets: "AI 智能客服",
};
let activeState = "home";
let panelMotion;
let pendingNavigation;
let finishEntrance;

function stripeLabelMarkup(label) {
  const initials = label.match(/^[A-Z]+/)?.[0] ?? "";
  const characters = [...label.slice(initials.length).trim()];
  const initialsRow = initials === "AIGC"
    ? `<span class="stripe__initials--sideways">${initials}</span>`
    : initials ? `<span>${initials}</span>` : "";
  const characterRows = characters.map((character) => `<span>${character}</span>`).join("");
  return `<div class="stripe__label stripe__label--stacked" aria-hidden="true">${initialsRow}${characterRows}</div>`;
}

function stripeMarkup(index, action = "") {
  const label = navigationLabels[action];
  return `
    <div class="stripe${label ? " is-action" : ""}" data-index="${index}">
      <div class="stripe__surface">
        <div class="stripe__bg"></div>
        ${
          label
            ? `<button class="stripe__hit" type="button" data-action="${action}" aria-label="${action === "home" ? "回首页" : label}"${action === "home" ? "" : ` aria-controls="${action === "menu" ? "mobileMenu" : "panel"}" aria-expanded="false"`}></button>
               ${stripeLabelMarkup(label)}`
            : ""
        }
      </div>
    </div>`;
}

function actionsForViewport(openIndex = 0) {
  if (isMobile()) return new Map([[6, "menu"]]);
  return new Map(["home", ...sectionActions].map((action, index) => [
    index <= openIndex ? index : desktopPanelColumns + index,
    action,
  ]));
}

function paintStripes(container, palette, waveTint) {
  const isNavigation = container.classList.contains("stage-nav");
  container.querySelectorAll(".stripe").forEach((stripe) => {
    const [top, bottom] = palette[Number(stripe.dataset.index) % palette.length];
    const surface = stripe.querySelector(".stripe__surface");
    surface.style.setProperty("--stripe-top", top);
    surface.style.setProperty("--stripe-bottom", bottom);
    if (isNavigation) surface.style.setProperty("--stripe-wave-tint", waveTint ?? bottom);
  });
}

function pulseStripe(stripe, replay = false) {
  if (!stripe || reducedMotion.matches) return;
  const background = stripe.querySelector(".stripe__bg");
  const [pulse] = background.getAnimations();
  if (pulse && !replay) return;

  const advance = "cubic-bezier(0.22, 0.61, 0.36, 1)";
  const retreat = "cubic-bezier(0.4, 0, 0.22, 1)";
  const drawn = pulse ? getComputedStyle(background) : null;
  const fromTransform = drawn?.transform ?? "translateY(0)";
  const fromLight = drawn?.getPropertyValue("--stripe-wave-light") ?? "0%";
  const peakLight = stripe.classList.contains("is-action") ? "46%" : "0%";
  const coral = stripe.closest('.stage-nav[data-palette="coral"]');
  pulse?.cancel();
  background.animate([
    { transform: fromTransform, "--stripe-wave-light": fromLight, easing: advance },
    ...(coral ? [{ "--stripe-wave-light": "43%", offset: 0.24, easing: advance }] : []),
    { transform: "translateY(-44%)", "--stripe-wave-light": peakLight, offset: 0.42, easing: retreat },
    ...(coral ? [{ "--stripe-wave-light": "43%", offset: 0.65, easing: retreat }] : []),
    { transform: "translateY(0)", "--stripe-wave-light": "0%" },
  ], { duration: 1080 });
}

function bindStageInteraction(experience) {
  experience.addEventListener("pointerover", (event) => {
    if (event.pointerType !== "mouse" || !document.body.classList.contains("is-ready")) return;
    const stripe = event.target.closest(".stripe");
    if (stripe && !stripe.contains(event.relatedTarget)) pulseStripe(stripe);
  });

  experience.addEventListener("click", (event) => {
    const button = event.target.closest(".stripe__hit");
    if (!button) return;
    pulseStripe(button.closest(".stripe"), true);
    const action = button.dataset.action;

    if (action === "home") closeAll();
    else if (action === "menu") openMobileMenu();
    else openPanel(action);
  });
}

function renderHomeStage(openIndex = 0) {
  const stage = document.getElementById("stage");
  const nav = document.getElementById("stageNav");
  const mobile = isMobile();
  const count = mobile ? 7 : desktopStripeCount;
  if (Number(stage.dataset.columns) !== count) {
    stage.dataset.columns = count;
    const backdrop = Array.from({ length: count }, (_, index) => stripeMarkup(index));
    if (!mobile) {
      const decor = backdrop.splice(1, desktopPanelColumns);
      backdrop.splice(1, 0, `<div class="stage__spacer">${decor.join("")}</div>`);
    }
    stage.innerHTML = backdrop.join("");
    nav.innerHTML = [...actionsForViewport()].map(([index, action]) => stripeMarkup(index, action)).join("");
  }
  for (const [index, action] of actionsForViewport(openIndex)) {
    const control = nav.querySelector(`[data-action="${action}"]`);
    const stripe = control.closest(".stripe");
    stripe.dataset.index = index;
    stripe.style.setProperty("--stripe-slot", index);
    if (action === "home") {
      const onCover = activeState === "home";
      control.hidden = onCover;
      const caption = control.nextElementSibling;
      caption.setAttribute("aria-hidden", String(!onCover));
      if (onCover) {
        caption.setAttribute("aria-current", "page");
        caption.tabIndex = -1;
      } else {
        caption.removeAttribute("aria-current");
        caption.removeAttribute("tabindex");
      }
    } else {
      const expanded = action === "menu" ? document.body.classList.contains("is-menu-open") : action === activeState;
      control.setAttribute("aria-expanded", String(expanded));
    }
  }
  const paletteName = portfolioSections[activeState]?.palette ?? "coral";
  const palette = palettes[paletteName];
  const [themeColor] = palette[0];
  nav.dataset.palette = paletteName;
  stage.style.setProperty("--stage-background", themeColor);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor);
  paintStripes(stage, palette);
  paintStripes(nav, palette, waveTints[paletteName]);
}

function portfolioPanel(name, {
  title,
  context,
  brief,
  focus,
  deliverable,
  pageRanges,
  directory = "portfolio-pages",
  defaultSize = [1920, 1080],
  pageSizes = {},
}) {
  const pageNumbers = pageRanges.flatMap(([first, last]) =>
    Array.from({ length: last - first + 1 }, (_, index) => first + index),
  );
  const pages = pageNumbers.map((page, index) => {
    const [width, height] = pageSizes[page] ?? defaultSize;
    const loading = index === 0 ? "eager" : "lazy";
    const priority = index === 0 ? "high" : "low";
    const caption = `${title}，第 ${index + 1} 张`;
    const asset = `assets/${directory}/${page}`;
    return `<button class="portfolio-page" type="button" aria-label="查看大图，${caption}">
      <picture>
        <source type="image/webp" srcset="${asset}-800.webp 800w, ${asset}-1440.webp 1440w" sizes="${previewSizes}">
        <img src="${asset}.jpg" width="${width}" height="${height}" alt="${caption}" loading="${loading}" decoding="async" fetchpriority="${priority}">
      </picture>
    </button>`;
  });
  return `<nav class="case-bar" aria-label="项目导航">
    <button class="case-control" type="button" data-case-action="menu" aria-label="返回项目目录" aria-controls="mobileMenu" aria-expanded="false">← 目录</button>
    <strong class="case-bar__title">${navigationLabels[name]}</strong>
  </nav>
  <article class="panel__inner portfolio-panel">
    <header class="case-intro">
      <div class="case-intro__heading">
        <h2>${title}</h2>
        ${context ? `<p class="case-intro__context">${context}</p>` : ""}
      </div>
      <p>${brief}</p>
      <dl>
        <div><dt>设计重点</dt><dd>${focus}</dd></div>
        <div><dt>方案呈现</dt><dd>${deliverable}</dd></div>
      </dl>
    </header>
    ${pages.join("")}
  </article>`;
}

function panelSlotX(index) {
  return isMobile() ? 0 : ((index + 1) * innerWidth) / desktopStripeCount;
}

function queueWhileSliding(action) {
  if (isMobile() || reducedMotion.matches || panelMotion?.playState !== "running") {
    pendingNavigation = undefined;
    return false;
  }
  pendingNavigation = action;
  return true;
}

function finishPanelMove() {
  panelMotion = undefined;
  const action = pendingNavigation;
  pendingNavigation = undefined;
  if (action === "home") closeAll();
  else if (action) openPanel(action);
}

function movePanel(panel, fromX, toX) {
  panelMotion?.cancel();
  panelMotion = undefined;
  if (reducedMotion.matches || Math.abs(fromX - toX) < 1) return;
  const motion = panel.animate(
    [
      { transform: `translateX(${fromX}px)`, visibility: "visible" },
      { transform: `translateX(${toX}px)`, visibility: "visible" },
    ],
    { duration: slideDuration, easing: slideEasing },
  );
  panelMotion = motion;
  motion.addEventListener("finish", () => {
    if (panelMotion === motion) finishPanelMove();
  }, { once: true });
}

function showPortfolioSheet(panel, name, offset, panelTravel) {
  const portfolio = portfolioSections[name];
  const sheet = document.createElement("div");
  sheet.className = "panel__sheet";
  sheet.tabIndex = 0;
  sheet.style.setProperty("--case-accent", palettes[portfolio.palette][0][0]);
  sheet.innerHTML = portfolioPanel(name, portfolio);

  const previousSheets = [...panel.querySelectorAll(".panel__sheet")];
  if (!previousSheets.length || !offset) {
    panel.replaceChildren(sheet);
    return;
  }

  const timing = { duration: slideDuration, easing: slideEasing };
  const panelX = panel.getBoundingClientRect().left;
  // Keep the outgoing artwork in place while the shell follows the incoming one.
  for (const previous of previousSheets) {
    const previousOffset = previous.getBoundingClientRect().left - panelX;
    previous.classList.add("is-leaving");
    previous.inert = true;
    previous.setAttribute("aria-hidden", "true");
    previous.getAnimations().forEach((animation) => animation.cancel());
    previous.animate(
      [
        { transform: `translateX(${previousOffset}px)` },
        { transform: `translateX(${previousOffset - panelTravel}px)` },
      ],
      { ...timing, fill: "both" },
    );
  }
  panel.append(sheet);

  const arrival = sheet.animate(
    [{ transform: `translateX(${offset}px)` }, { transform: "none" }],
    { ...timing, fill: "backwards" },
  );
  const cleanUp = () => {
    if (sheet.isConnected && !sheet.classList.contains("is-leaving")) {
      previousSheets.forEach((previous) => previous.remove());
    }
  };
  arrival.finished.then(cleanUp, cleanUp);
}

function hidePanel(withMotion = true) {
  const panel = document.getElementById("panel");
  if (panel.classList.contains("is-open")) {
    const fromX = panel.getBoundingClientRect().left;
    const openIndex = sectionActions.indexOf(activeState) + 1;
    const toX = isMobile() ? innerWidth : panelSlotX(desktopPanelColumns + openIndex);
    panel.classList.remove("is-open");
    if (withMotion) movePanel(panel, fromX, toX);
  }
  if (!withMotion) {
    panelMotion?.cancel();
    panelMotion = undefined;
  }
  panel.inert = true;
}

function openPanel(name) {
  const panel = document.getElementById("panel");
  if (!panel || !Object.hasOwn(portfolioSections, name) || queueWhileSliding(name)) return;
  if (activeState === name) {
    if (document.body.classList.contains("is-menu-open")) closeMobileMenu();
    return;
  }
  const mobile = isMobile();
  const menu = sectionActions.indexOf(name) + 1;
  const panelIsOpen = panel.classList.contains("is-open");
  const launchRight = document.querySelector(`[data-action="${name}"]`)?.getBoundingClientRect().right ?? innerWidth;
  const fromX = panelIsOpen || panelMotion?.playState === "running"
    ? panel.getBoundingClientRect().left
    : launchRight;
  const toX = panelSlotX(menu);

  let sheetOffset = 0;
  if (!mobile && panelIsOpen && !reducedMotion.matches) {
    const width = panel.getBoundingClientRect().width;
    if (menu > sectionActions.indexOf(activeState) + 1) {
      // The left edge slides behind the destination tab as it crosses the panel.
      sheetOffset = Math.max(1, launchRight - fromX);
    } else {
      // On the way back, the first returning tab covers the sheet's right edge.
      const returningTab = document.querySelector(`[data-action="${sectionActions[menu]}"]`);
      sheetOffset = Math.min(-1, returningTab.getBoundingClientRect().left - fromX - width);
    }
  }

  activeState = name;
  document.documentElement.style.setProperty("--panel-menu", String(menu));
  document.body.classList.add("is-content-open");
  setMobileMenu(false);
  renderHomeStage(menu);
  showPortfolioSheet(panel, name, sheetOffset, toX - fromX);
  panel.lang = "zh-CN";
  panel.setAttribute("aria-label", navigationLabels[name]);
  panel.classList.add("is-open");
  panel.inert = false;
  movePanel(panel, fromX, toX);
}

function setMobileMenu(open) {
  const menu = document.getElementById("mobileMenu");
  const panel = document.getElementById("panel");
  document.body.classList.toggle("is-menu-open", open);
  menu.classList.toggle("is-open", open);
  menu.inert = !open;
  panel.inert = open || !panel.classList.contains("is-open");
  document.querySelectorAll('[data-action="menu"], [data-case-action="menu"]').forEach((control) => {
    control.setAttribute("aria-expanded", String(open));
  });
}

function openMobileMenu() {
  if (!isMobile()) return;
  const menu = document.getElementById("mobileMenu");
  const palette = palettes[portfolioSections[activeState]?.palette ?? "coral"];
  menu.style.setProperty("--case-accent", palette[0][0]);
  document.getElementById("mobileMenuHome").hidden = activeState === "home";
  menu.querySelectorAll("[data-open]").forEach((button) => {
    if (button.dataset.open === activeState) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
  setMobileMenu(true);
  const current = menu.querySelector('[aria-current="true"]') ?? menu.querySelector('[data-open]');
  current?.focus({ preventScroll: true });
}

function closeMobileMenu() {
  setMobileMenu(false);
  const launcher = activeState === "home"
    ? document.querySelector('[data-action="menu"]')
    : document.querySelector('.panel__sheet:not(.is-leaving) [data-case-action="menu"]');
  launcher?.focus({ preventScroll: true });
}

function closeAll(withMotion = true) {
  if (withMotion && queueWhileSliding("home")) return;
  const fromKeyboard = document.activeElement?.matches('[data-action="home"]:focus-visible');
  pendingNavigation = undefined;
  hidePanel(withMotion);
  activeState = "home";
  setMobileMenu(false);
  document.body.classList.remove("is-content-open");
  renderHomeStage();
  if (fromKeyboard) {
    document.querySelector('[data-action="home"] + .stripe__label')?.focus({ preventScroll: true });
  }
}

function bindDirectoryPress(menu) {
  let pressedRow;
  let pointerId;
  let releaseTimer;

  function clearPress() {
    clearTimeout(releaseTimer);
    pressedRow?.classList.remove("is-pressed");
    pressedRow = undefined;
    pointerId = undefined;
  }

  menu.addEventListener("pointerdown", (event) => {
    const row = event.target.closest("[data-open]");
    if (!row || !event.isPrimary || event.button !== 0) return;
    clearPress();
    pointerId = event.pointerId;
    pressedRow = row;
    pressedRow.classList.add("is-pressed");
  });
  window.addEventListener("pointerup", (event) => {
    if (event.pointerId === pointerId) releaseTimer = setTimeout(clearPress, 100);
  });
  window.addEventListener("pointercancel", (event) => {
    if (event.pointerId === pointerId) clearPress();
  });
}

function bindImageViewer() {
  const viewer = document.getElementById("imageViewer");
  const viewTitle = document.getElementById("imageViewerTitle");
  const image = document.getElementById("viewedImage");
  const viewport = document.getElementById("imageViewport");
  const canvas = document.getElementById("imageCanvas");
  const zoomIn = document.getElementById("zoomImage");
  const zoomOut = document.getElementById("zoomOutImage");
  const fit = document.getElementById("resetImageZoom");
  const level = document.getElementById("imageZoomLevel");
  let opener;
  let fullImage;
  let imageSize;
  let fittedWidth;
  let zoomIndex;
  let zoomSteps;
  let drag;

  function showWidth(width, center) {
    const before = center && image.getBoundingClientRect();
    image.style.width = `${width}px`;

    if (before?.width && before.height) {
      const imageX = Math.max(0, Math.min(1, (center.x - before.left) / before.width));
      const imageY = Math.max(0, Math.min(1, (center.y - before.top) / before.height));
      const after = image.getBoundingClientRect();
      viewport.scrollLeft += after.left + imageX * after.width - center.x;
      viewport.scrollTop += after.top + imageY * after.height - center.y;
    }

    const canPan = viewport.scrollWidth > viewport.clientWidth + 1 || viewport.scrollHeight > viewport.clientHeight + 1;
    viewport.classList.toggle("can-pan", canPan);
    zoomOut.disabled = zoomIndex === 0;
    zoomIn.disabled = zoomIndex === zoomSteps;
    level.value = `${Math.round(width / imageSize.width * 100)}%`;
  }

  function fitImage() {
    const space = getComputedStyle(canvas);
    const availableWidth = viewport.clientWidth - parseFloat(space.paddingLeft) - parseFloat(space.paddingRight);
    const availableHeight = viewport.clientHeight - parseFloat(space.paddingTop) - parseFloat(space.paddingBottom);
    const ratio = imageSize.height / imageSize.width;
    const isLong = ratio > 1.1;
    canvas.classList.toggle("is-long", isLong);
    const widthAtAvailableHeight = isLong ? availableWidth : availableHeight / ratio;
    fittedWidth = Math.max(1, Math.floor(Math.min(imageSize.width, availableWidth, widthAtAvailableHeight)));
    zoomIndex = 0;
    zoomSteps = Math.ceil(Math.log(imageSize.width / fittedWidth) / Math.log(1.25));
    showWidth(fittedWidth);
    viewport.scrollTo(0, 0);
  }

  function zoomBy(direction) {
    const next = zoomIndex + direction;
    if (next < 0 || next > zoomSteps) return;
    zoomIndex = next;
    const scale = (imageSize.width / fittedWidth) ** (zoomIndex / Math.max(zoomSteps, 1));
    const width = Math.round(fittedWidth * scale);
    const rect = viewport.getBoundingClientRect();
    showWidth(width, {
      x: rect.left + viewport.clientLeft + viewport.clientWidth / 2,
      y: rect.top + viewport.clientTop + viewport.clientHeight / 2,
    });
  }

  zoomIn.addEventListener("click", () => zoomBy(1));
  zoomOut.addEventListener("click", () => zoomBy(-1));
  fit.addEventListener("click", fitImage);
  window.addEventListener("resize", () => {
    if (viewer.open) fitImage();
  });

  viewport.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || !viewport.classList.contains("can-pan")) return;
    // Let the scrollbar keep its native drag behavior.
    const rect = viewport.getBoundingClientRect();
    const x = event.clientX - rect.left - viewport.clientLeft;
    const y = event.clientY - rect.top - viewport.clientTop;
    if (x < 0 || x >= viewport.clientWidth || y >= viewport.clientHeight) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add("is-dragging");
  });
  viewport.addEventListener("pointermove", (event) => {
    if (drag?.id !== event.pointerId) return;
    viewport.scrollLeft = drag.left + drag.x - event.clientX;
    viewport.scrollTop = drag.top + drag.y - event.clientY;
  });
  function stopDrag(event) {
    if (event && drag?.id !== event.pointerId) return;
    drag = undefined;
    viewport.classList.remove("is-dragging");
  }
  viewport.addEventListener("pointerup", stopDrag);
  viewport.addEventListener("pointercancel", stopDrag);
  viewport.addEventListener("lostpointercapture", stopDrag);

  viewer.addEventListener("close", () => {
    if (viewer.open) return;
    stopDrag();
    fullImage = undefined;
    image.removeAttribute("src");
    opener?.focus({ preventScroll: true });
    opener = undefined;
  });

  return (page) => {
    if (viewer.open) return;
    const preview = page.querySelector("img");
    opener = page;
    imageSize = {
      width: Number(preview.getAttribute("width")),
      height: Number(preview.getAttribute("height")),
    };
    image.width = imageSize.width;
    image.height = imageSize.height;
    image.style.aspectRatio = `${imageSize.width} / ${imageSize.height}`;
    image.alt = preview.alt;
    viewTitle.textContent = preview.alt;
    const previewSrc = preview.currentSrc || preview.src;
    image.src = previewSrc;
    viewer.showModal();
    fitImage();

    if (previewSrc === preview.src) return;
    const original = new Image();
    fullImage = original;
    original.src = preview.src;
    original.decode().then(() => {
      if (viewer.open && fullImage === original) image.src = original.src;
    }).catch(() => {
      // The preview stays visible if the original cannot load.
    });
  };
}

function bindCaseInteraction() {
  const panel = document.getElementById("panel");
  const menu = document.getElementById("mobileMenu");
  const openImage = bindImageViewer();

  document.getElementById("mobileMenuLinks").innerHTML = sectionActions.map((action) =>
    `<button class="menu-link" type="button" data-open="${action}">${navigationLabels[action]}</button>`,
  ).join("");
  bindDirectoryPress(menu);
  document.getElementById("closeMobileMenu").addEventListener("click", closeMobileMenu);
  document.getElementById("mobileMenuHome").addEventListener("click", () => {
    closeAll();
    document.querySelector('[data-action="menu"]')?.focus({ preventScroll: true });
  });
  menu.addEventListener("click", (event) => {
    const link = event.target.closest("[data-open]");
    if (!link) return;
    const wasCurrent = link.dataset.open === activeState;
    openPanel(link.dataset.open);
    if (!wasCurrent) panel.querySelector(".panel__sheet:not(.is-leaving)")?.focus({ preventScroll: true });
  });

  panel.addEventListener("click", (event) => {
    if (event.target.closest('[data-case-action="menu"]')) {
      openMobileMenu();
      return;
    }

    const page = event.target.closest(".portfolio-page");
    if (page) openImage(page);
  });
}

function renderSoldOut() {
  const stage = document.getElementById("soldOutStage");
  if (!stage) return;
  const count = isMobile() ? 7 : desktopStripeCount;
  stage.innerHTML = Array.from({ length: count }, (_, index) => stripeMarkup(index)).join("");
  paintStripes(stage, palettes.coral);
}

function prepareMobileDirectoryCue(nav) {
  const label = nav.querySelector('[data-action="menu"] + .stripe__label');
  if (!label || reducedMotion.matches) return;

  const lifecycle = new AbortController();
  const { signal } = lifecycle;
  let timer;
  const stop = () => {
    clearTimeout(timer);
    lifecycle.abort();
    label.classList.remove("is-menu-cueing");
  };
  for (const type of ["pointerdown", "keydown", "click"]) {
    window.addEventListener(type, stop, { capture: true, signal });
  }
  reducedMotion.addEventListener("change", stop, { signal });

  return async () => {
    const title = document.getElementById("wordmark");
    const fades = [...label.getAnimations(), ...title.getAnimations()];
    await Promise.allSettled(fades.map((animation) => animation.finished));
    if (signal.aborted) return;

    timer = setTimeout(() => {
      if (!label.isConnected || !isMobile() || activeState !== "home" || reducedMotion.matches) {
        stop();
        return;
      }
      label.addEventListener("animationend", stop, { once: true, signal });
      label.addEventListener("animationcancel", stop, { once: true, signal });
      label.classList.add("is-menu-cueing");
    }, 300);
  };
}

function startEntrance(stage, nav) {
  const revealControls = () => {
    document.body.classList.add("is-ready");
    nav.inert = false;
  };
  if (reducedMotion.matches) {
    revealControls();
    return;
  }

  const scheduleDirectoryCue = prepareMobileDirectoryCue(nav);
  stage.classList.add("is-entering");
  const mobile = isMobile();
  const columns = mobile ? 7 : desktopStripeCount;
  const motions = [...document.querySelectorAll(".stage .stripe__surface, .stage-nav .stripe__surface")].map((surface) => {
    const slot = Number(surface.parentElement.dataset.index);
    // Surfaces at the same slot rise together, including the clickable overlay.
    const rank = (slot * (mobile ? 3 : 7)) % columns;
    return surface.animate(
      [{ transform: "translateY(101%)" }, { transform: "none" }],
      { delay: 230 + rank * (mobile ? 43 : 20), duration: 650, easing: riseEasing, fill: "backwards" },
    );
  });
  const controlsTimer = setTimeout(revealControls, 935);
  const complete = () => {
    if (finishEntrance !== complete) return;
    finishEntrance = undefined;
    clearTimeout(controlsTimer);
    for (const motion of motions) motion.cancel();
    revealControls();
    stage.classList.remove("is-entering");
    scheduleDirectoryCue?.();
  };
  finishEntrance = complete;
  Promise.allSettled(motions.map((motion) => motion.finished)).then(complete);
}

function initHome() {
  document.documentElement.style.setProperty("--panel-columns", desktopPanelColumns);
  document.documentElement.style.setProperty("--portfolio-slide", `${slideDuration}ms`);
  document.documentElement.style.setProperty("--portfolio-ease", slideEasing);
  renderHomeStage();
  bindStageInteraction(document.getElementById("experience"));
  bindCaseInteraction();
  startEntrance(document.getElementById("stage"), document.getElementById("stageNav"));
  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || document.getElementById("imageViewer").open) return;
    if (document.body.classList.contains("is-menu-open")) {
      closeMobileMenu();
      return;
    }
    if (activeState === "home" && !pendingNavigation) return;
    const focusAction = isMobile() ? "menu" : activeState;
    closeAll();
    document.querySelector(`[data-action="${focusAction}"]`)?.focus({ preventScroll: true });
  });
  reducedMotion.addEventListener("change", ({ matches }) => {
    if (!matches) return;
    finishEntrance?.();
    panelMotion?.cancel();
    document.querySelectorAll(".panel__sheet, .stripe__bg").forEach((element) => {
      element.getAnimations().forEach((animation) => animation.cancel());
    });
    finishPanelMove();
  });
  let mobile = isMobile();
  window.addEventListener("resize", () => {
    const nextMobile = isMobile();
    if (nextMobile !== mobile) {
      mobile = nextMobile;
      finishEntrance?.();
      closeAll(false);
    }
  });
}

if (document.body.dataset.page === "sold-out") renderSoldOut();
else initHome();
