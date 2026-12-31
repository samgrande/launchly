(() => {
  if (window.__homepageDashboardEdit) return;
  window.__homepageDashboardEdit = { loading: true };

  const STORAGE_KEY = "homepageDashboardLayoutV1";
  const API_URL = "/api/dashboard-layout";
  const apiHeaders = (extra = {}) => {
    const headers = { ...extra };
    try {
      const token = localStorage.getItem("launchly-api-token");
      if (token) headers["x-launchly-token"] = token;
    } catch {}
    return headers;
  };
  const GRID_COLUMNS = 12;
  const PALETTE = ["slate", "red", "amber", "green", "teal", "blue", "violet", "pink"];
  const ERROR_TEXT =
    /\b(api error|failed to|unavailable|offline|cannot connect|connection refused|timeout|timed out)\b/i;

  const DEFAULTS = {
    "service:Jellyfin": { x: 0, y: 0, w: 6, h: 2, minW: 3, minH: 2, maxW: 12, maxH: 5 },
    "service:Uptime Kuma": { x: 6, y: 0, w: 6, h: 2, minW: 3, minH: 2, maxW: 12, maxH: 5 },
    "service:qBittorrent": { x: 0, y: 2, w: 6, h: 3, minW: 3, minH: 3, maxW: 12, maxH: 6 },
    "service:FileBrowser": { x: 9, y: 5, w: 3, h: 3, minW: 3, minH: 2, maxW: 12, maxH: 6 },
    "service:Syncthing": { x: 9, y: 2, w: 3, h: 3, minW: 3, minH: 3, maxW: 12, maxH: 6 },
    "notes:main": { x: 0, y: 5, w: 12, h: 2, minW: 3, minH: 2, maxW: 12, maxH: 6 },
  };

  const FALLBACK = { x: 0, y: 0, w: 4, h: 2, minW: 3, minH: 2, maxW: 12, maxH: 6 };

  const ICONS = {
    edit: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    save: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 3h14l2 2v14l-2 2H5l-2-2V5Zm2 2v6h10V5H7Zm0 12h10v-4H7Z"/></svg>',
    cancel: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 2 9 5-9 5-9-5Zm-9 9 9 5 9-5M3 15l9 5 9-5"/></svg>',
    move: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2v20M2 12h20m-3-3 3 3-3 3M5 9l-3 3 3 3M9 5l3-3 3 3M9 19l3 3 3-3"/></svg>',
    resize:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 20h-6m6 0v-6M4 4h6M4 4v6"/></svg>',
  };

  const state = {
    ready: false,
    edit: false,
    dirty: false,
    grid: null,
    engine: null,
    items: [],
    layouts: {},
    settings: null,
    original: null,
    saved: null,
    toolbar: null,
    panel: null,
    drag: null,
    pending: null,
    frame: 0,
    sizeObserver: null,
    refreshTimer: 0,
    toolbarTimer: 0,
    panelTimer: 0,
    moveTimer: 0,
    glassTimer: 0,
    layoutReady: false,
  };

  const q = (selector, root = document) => root.querySelector(selector);
  const qa = (selector, root = document) => [...root.querySelectorAll(selector)];
  const clone = (value) =>
    typeof structuredClone === "function" ? structuredClone(value) : JSON.parse(JSON.stringify(value));
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const elementRect = (element) => {
    const rect = element.getBoundingClientRect();
    return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  };

  const setItemSize = (element, width, height) => {
    if (!element || !Number.isFinite(width) || !Number.isFinite(height)) return;
    element.style.setProperty("--item-w", `${Math.round(width * 10) / 10}px`);
    element.style.setProperty("--item-h", `${Math.round(height * 10) / 10}px`);
  };

  const measureItem = (item) => {
    if (!item || !isVisible(item)) return;
    setItemSize(item.el, item.el.offsetWidth, item.el.offsetHeight);
  };

  const measureItems = () => {
    for (const item of state.items) measureItem(item);
  };

  const observeItems = () => {
    if (typeof ResizeObserver !== "function") {
      measureItems();
      return;
    }
    if (!state.sizeObserver) {
      state.sizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const box = entry.borderBoxSize && entry.borderBoxSize[0];
          setItemSize(
            entry.target,
            box ? box.inlineSize : entry.target.offsetWidth,
            box ? box.blockSize : entry.target.offsetHeight,
          );
        }
      });
    }
    state.sizeObserver.disconnect();
    for (const item of state.items) {
      if (isVisible(item)) state.sizeObserver.observe(item.el);
    }
    measureItems();
  };

  const currentTheme = () => {
    const found = qa("html[class*='theme-']")
      .flatMap((el) => [...el.classList])
      .map((name) => name.replace("theme-", ""))
      .find((name) => PALETTE.includes(name));
    return found || "slate";
  };

  const defaultSettings = () => ({
    theme: currentTheme(),
    glass: { transparency: 15, blur: 0 },
    availableOnly: false,
    hidden: [],
    mobileOrder: [],
  });

  const defaultFor = (id) => ({ ...(DEFAULTS[id] || FALLBACK) });

  const loadScript = (src) =>
    new Promise((resolve, reject) => {
      if (window.GridStack && window.GridStack.Engine) {
        resolve();
        return;
      }
      const existing = q(`script[src="${src}"]`);
      if (existing) {
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.dataset.dashboardEditEngine = "true";
      script.addEventListener("load", resolve, { once: true });
      script.addEventListener("error", reject, { once: true });
      document.head.appendChild(script);
    });

  const discover = () => {
    const found = [];
    for (const item of qa(":is(#layout-groups, #services) li.service[data-name]")) {
      found.push({ id: `service:${item.dataset.name}`, el: item, name: item.dataset.name, type: "service" });
    }
    const notes = q("#notes-widget");
    if (notes) found.push({ id: "notes:main", el: notes, name: "Notes", type: "notes" });
    return found;
  };

  const rectsCollide = (a, b) => !(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y);

  const findFreeSpot = (w, h, excludeId) => {
    const occupied = state.items
      .filter((item) => item.id !== excludeId && !state.settings.hidden.includes(item.id))
      .map((item) => state.layouts[item.id])
      .filter(Boolean);
    for (let y = 0; y < 48; y += 1) {
      for (let x = 0; x <= GRID_COLUMNS - w; x += 1) {
        const candidate = { x, y, w, h };
        if (!occupied.some((rect) => rectsCollide(candidate, rect))) return { x, y };
      }
    }
    return { x: 0, y: 48 };
  };

  const normalize = (input) => {
    const settings = defaultSettings();
    const source = input && typeof input === "object" ? input : {};
    const savedItems = Array.isArray(source.items) ? source.items : [];
    const savedMap = new Map(
      savedItems.filter((item) => item && typeof item.id === "string").map((item) => [item.id, item]),
    );
    const layouts = {};

    for (const item of state.items) {
      const fallback = defaultFor(item.id);
      const saved = savedMap.get(item.id);
      const rect =
        saved &&
        Number.isFinite(saved.x) &&
        Number.isFinite(saved.y) &&
        Number.isFinite(saved.w) &&
        Number.isFinite(saved.h)
          ? {
              x: clamp(Math.round(saved.x), 0, GRID_COLUMNS - 1),
              y: clamp(Math.round(saved.y), 0, 96),
              w: clamp(Math.round(saved.w), fallback.minW || 1, fallback.maxW || GRID_COLUMNS),
              h: clamp(Math.round(saved.h), fallback.minH || 2, fallback.maxH || 12),
            }
          : { ...fallback };
      rect.minW = fallback.minW;
      rect.minH = fallback.minH;
      rect.maxW = fallback.maxW;
      rect.maxH = fallback.maxH;
      layouts[item.id] = rect;
    }

    const sourceSettings = source.settings && typeof source.settings === "object" ? source.settings : {};
    const sourceGlass = sourceSettings.glass && typeof sourceSettings.glass === "object" ? sourceSettings.glass : {};
    const legacyOpacity = Number(sourceGlass.opacity);
    let savedTransparency =
      sourceGlass.transparency != null
        ? Number(sourceGlass.transparency)
        : Number.isFinite(legacyOpacity)
          ? 100 - legacyOpacity
          : settings.glass.transparency;
    let savedBlur = Number(sourceGlass.blur ?? settings.glass.blur);
    // Migrate old defaults (transparency 70 / blur 8) to new denser defaults.
    // Explicit user choices are preserved because they differ from the old defaults.
    const looksLikeOldDefault =
      (savedTransparency === 70 && (savedBlur === 8 || !Number.isFinite(savedBlur))) ||
      (sourceGlass.transparency == null && !Number.isFinite(legacyOpacity));
    if (looksLikeOldDefault) {
      savedTransparency = 15;
      savedBlur = 0;
    }
    settings.theme = currentTheme();
    settings.glass.transparency = clamp(
      Number.isFinite(savedTransparency) ? savedTransparency : settings.glass.transparency,
      0,
      95,
    );
    settings.glass.blur = clamp(Number.isFinite(savedBlur) ? savedBlur : 0, 0, 24);
    settings.availableOnly = sourceSettings.availableOnly === true;
    settings.hidden = Array.isArray(sourceSettings.hidden)
      ? sourceSettings.hidden.filter((id) => state.items.some((item) => item.id === id))
      : [];
    const order = Array.isArray(sourceSettings.mobileOrder)
      ? sourceSettings.mobileOrder.filter((id) => state.items.some((item) => item.id === id))
      : [];
    settings.mobileOrder = [...new Set([...order, ...state.items.map((item) => item.id)])];

    return { layouts, settings, version: 1, savedAt: source.savedAt || null };
  };

  const readLocal = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const isAvailable = (item) => {
    if (item.type !== "service") return true;
    const card = item.el.querySelector(".service-card") || item.el;
    const text = card.innerText || "";
    if (ERROR_TEXT.test(text)) return false;
    const statuses = qa("[data-status]", card)
      .map((node) => node.dataset.status)
      .filter(Boolean);
    return !(statuses.length && statuses.every((status) => status === "bad"));
  };

  const isVisible = (item) =>
    !state.settings.hidden.includes(item.id) && (!state.settings.availableOnly || isAvailable(item));

  const captureRects = () => {
    const rects = new Map();
    for (const item of state.items) {
      if (isVisible(item)) rects.set(item.id, elementRect(item.el));
    }
    return rects;
  };

  const animateRects = (before, { skipId = null, duration = 200 } = {}) => {
    if (!before || reducedMotion() || !document.documentElement.animate) return;
    for (const item of state.items) {
      if (item.id === skipId || !isVisible(item)) continue;
      const first = before.get(item.id);
      if (!first) continue;
      const last = elementRect(item.el);
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      const sx = last.width ? first.width / last.width : 1;
      const sy = last.height ? first.height / last.height : 1;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) continue;
      for (const animation of item.el.getAnimations()) {
        if (animation.id === "dashboard-layout") animation.cancel();
      }
      const animation = item.el.animate(
        [
          { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`, transformOrigin: "top left" },
          { transform: "translate3d(0, 0, 0) scale(1, 1)", transformOrigin: "top left" },
        ],
        { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "none" },
      );
      animation.id = "dashboard-layout";
    }
  };

  const animateRect = (element, first, last, duration = 260) => {
    if (!first || !last || reducedMotion() || !element.animate) return;
    const dx = first.left - last.left;
    const dy = first.top - last.top;
    const sx = last.width ? first.width / last.width : 1;
    const sy = last.height ? first.height / last.height : 1;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) return;
    for (const animation of element.getAnimations()) {
      if (animation.id === "dashboard-layout") animation.cancel();
    }
    const animation = element.animate(
      [
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`, transformOrigin: "top left" },
        { transform: "translate3d(0, 0, 0) scale(1, 1)", transformOrigin: "top left" },
      ],
      { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "none" },
    );
    animation.id = "dashboard-layout";
  };

  const sortByPosition = (a, b) => {
    const left = state.layouts[a.id] || FALLBACK;
    const right = state.layouts[b.id] || FALLBACK;
    return left.y - right.y || left.x - right.x || a.name.localeCompare(b.name);
  };

  const nodeFor = (id) => state.engine?.nodes.find((node) => node.id === id);

  const applyPositions = () => {
    for (const item of state.items) {
      const rect = state.layouts[item.id];
      if (!rect) continue;
      item.el.classList.add("dashboard-item");
      item.el.dataset.layoutId = item.id;
      item.el.style.setProperty("--gx", String(rect.x));
      item.el.style.setProperty("--gy", String(rect.y));
      item.el.style.setProperty("--gw", String(rect.w));
      item.el.style.setProperty("--gh", String(rect.h));
    }
    measureItems();
  };

  const applyVisibility = () => {
    const availableOnly = q("[data-available-only]");
    if (availableOnly) availableOnly.checked = state.settings.availableOnly;
    for (const item of state.items) {
      const visible = isVisible(item);
      item.el.style.setProperty("display", visible ? "" : "none", "important");
      item.el.dataset.available = isAvailable(item) ? "true" : "false";
      const checkbox = state.panel?.querySelector(`input[data-widget-id="${CSS.escape(item.id)}"]`);
      if (checkbox) checkbox.checked = !state.settings.hidden.includes(item.id);
      const status = state.panel?.querySelector(`[data-status-for="${CSS.escape(item.id)}"]`);
      if (status) {
        status.textContent = isAvailable(item) ? "available" : "unavailable";
        status.dataset.available = isAvailable(item) ? "true" : "false";
      }
    }
  };

  const rebuild = () => {
    if (!state.ready) return;
    const before = state.layoutReady ? captureRects() : null;
    for (const item of state.items) {
      if (!state.layouts[item.id]) {
        const fallback = defaultFor(item.id);
        const spot = findFreeSpot(fallback.w, fallback.h, item.id);
        state.layouts[item.id] = { ...fallback, x: spot.x, y: spot.y };
      }
    }

    const Engine = window.GridStack.Engine;
    const engine = new Engine({ column: GRID_COLUMNS, mode: "top" });
    const visible = state.items.filter(isVisible).sort(sortByPosition);
    for (const item of visible) {
      const rect = state.layouts[item.id];
      engine.addNode({
        id: item.id,
        x: rect.x,
        y: rect.y,
        w: rect.w,
        h: rect.h,
        minW: rect.minW,
        minH: rect.minH,
        maxW: rect.maxW,
        maxH: rect.maxH,
      });
    }
    if (engine.nodes.some((node) => engine.collideAll(node).length > 0)) {
      engine.compact("compact", false);
    }
    state.engine = engine;

    for (const node of engine.nodes) {
      state.layouts[node.id] = {
        ...state.layouts[node.id],
        x: node.x,
        y: node.y,
        w: node.w,
        h: node.h,
      };
    }

    applyPositions();
    applyVisibility();
    applyMobileOrder();
    observeItems();
    refreshPanel();
    animateRects(before, { duration: 220 });
    state.layoutReady = true;
  };

  const applyRefresh = () => {
    if (!state.ready || state.refreshing) return;
    state.refreshing = true;
    try {
      const current = discover();
      const known = new Set(current.map((item) => item.id));
      state.items = current;
      for (const id of Object.keys(state.layouts)) if (!known.has(id)) delete state.layouts[id];
      state.settings.hidden = state.settings.hidden.filter((id) => known.has(id));
      state.settings.mobileOrder = state.settings.mobileOrder.filter((id) => known.has(id));
      for (const item of state.items) {
        if (!state.settings.mobileOrder.includes(item.id)) state.settings.mobileOrder.push(item.id);
      }
      rebuild();
      if (state.edit) addHandles();
    } finally {
      state.refreshing = false;
    }
  };

  const refresh = () => {
    if (state.refreshing) return;
    const now = Date.now();
    if (state.lastRefreshAt && now - state.lastRefreshAt < 250) return;
    state.lastRefreshAt = now;
    applyRefresh();
  };

  const ensureGrid = () => {
    const container = q("#inner_wrapper > .container");
    const info = q("#information-widgets");
    const services = q(":is(#layout-groups, #services)");
    if (!container || !info || !services) return null;
    let grid = q("#dashboard-grid");
    if (!grid) {
      grid = document.createElement("div");
      grid.id = "dashboard-grid";
      grid.className = "dashboard-grid";
      container.insertBefore(grid, services);
    } else if (info.parentElement === grid) {
      container.insertBefore(info, grid);
    }
    if (services.parentElement !== grid) grid.appendChild(services);
    const notes = q("#notes-widget");
    if (notes && notes.parentElement !== grid) grid.insertBefore(notes, services);
    state.grid = grid;
    document.body.classList.add("dashboard-grid-ready");
    return grid;
  };

  const addHandles = () => {
    for (const item of state.items) {
      if (!isVisible(item)) continue;
      if (!q(":scope > .dashboard-edit-handle", item.el)) {
        const drag = document.createElement("div");
        drag.className = "dashboard-edit-handle dashboard-drag-handle";
        drag.dataset.editUi = "true";
        drag.setAttribute("role", "button");
        drag.setAttribute("tabindex", "0");
        drag.setAttribute("aria-label", `Move ${item.name}`);
        drag.innerHTML = ICONS.move;
        drag.addEventListener("pointerdown", (event) => startPointer(event, item, "move"));
        drag.addEventListener("keydown", (event) => handleKeydown(event, item, "move"));
        item.el.appendChild(drag);
      }
      if (!q(":scope > .dashboard-resize-handle", item.el)) {
        const resize = document.createElement("div");
        resize.className = "dashboard-edit-handle dashboard-resize-handle";
        resize.dataset.editUi = "true";
        resize.setAttribute("role", "button");
        resize.setAttribute("tabindex", "0");
        resize.setAttribute("aria-label", `Resize ${item.name}`);
        resize.innerHTML = ICONS.resize;
        resize.addEventListener("pointerdown", (event) => startPointer(event, item, "resize"));
        resize.addEventListener("keydown", (event) => handleKeydown(event, item, "resize"));
        item.el.appendChild(resize);
      }
    }
  };

  const removeHandles = () => {
    for (const handle of qa("[data-edit-ui='true']")) handle.remove();
  };

  const snapshotNodes = () =>
    state.engine.nodes.map((node) => ({
      id: node.id,
      x: node.x,
      y: node.y,
      w: node.w,
      h: node.h,
      minW: node.minW,
      minH: node.minH,
      maxW: node.maxW,
      maxH: node.maxH,
    }));

  const restoreNodes = (snapshot) => {
    if (!state.engine) return;
    for (const node of state.engine.nodes) {
      const saved = snapshot.find((value) => value.id === node.id);
      if (!saved) continue;
      node.x = saved.x;
      node.y = saved.y;
      node.w = saved.w;
      node.h = saved.h;
    }
  };

  const cellMetrics = () => {
    const styles = getComputedStyle(state.grid);
    const gap = parseFloat(styles.columnGap || styles.gap) || 18;
    const rowGap = parseFloat(styles.rowGap || styles.gap) || gap;
    const row = parseFloat(styles.gridAutoRows) || 80;
    const width = state.grid.getBoundingClientRect().width || window.innerWidth - 48;
    const column = (width - gap * (GRID_COLUMNS - 1)) / GRID_COLUMNS;
    return { x: column + gap, y: row + rowGap, gap, rowGap, row, column };
  };

  const spanSize = (span, unit, gap) => Math.max(0, span) * unit + Math.max(0, span - 1) * gap;

  const applyPreview = (drag, rawX, rawY) => {
    const element = drag.item.el;
    if (drag.mode === "resize") {
      const original = drag.snapshot.find((value) => value.id === drag.item.id);
      const { column, row, gap, rowGap } = drag.metrics;
      const minWidth = spanSize(original.minW || 3, column, gap);
      const maxWidth = Math.max(minWidth, spanSize(Math.min(original.maxW || GRID_COLUMNS, GRID_COLUMNS), column, gap));
      const minHeight = spanSize(original.minH || 2, row, rowGap);
      const maxHeight = Math.max(minHeight, spanSize(Math.min(original.maxH || 12, 12), row, rowGap));
      element.style.setProperty("--preview-w", `${clamp(drag.origin.width + rawX, minWidth, maxWidth)}px`);
      element.style.setProperty("--preview-h", `${clamp(drag.origin.height + rawY, minHeight, maxHeight)}px`);
      return;
    }
    const snappedX = element.offsetLeft - drag.originOffset.left;
    const snappedY = element.offsetTop - drag.originOffset.top;
    element.style.setProperty("--preview-x", `${rawX - snappedX}px`);
    element.style.setProperty("--preview-y", `${rawY - snappedY}px`);
  };

  const clearPreview = (element) => {
    for (const property of ["--preview-w", "--preview-h", "--preview-x", "--preview-y"]) {
      element.style.removeProperty(property);
    }
    element.classList.remove("is-interacting");
    element.removeAttribute("data-interaction");
  };

  const disposeDrag = () => {
    if (state.frame) {
      cancelAnimationFrame(state.frame);
      state.frame = 0;
    }
    if (state.drag) clearPreview(state.drag.item.el);
    state.drag = null;
    state.pending = null;
    document.body.classList.remove("dashboard-dragging");
  };

  const applyDrag = (item, mode, dx, dy, snapshot) => {
    const node = nodeFor(item.id);
    if (!node) return;
    const before = captureRects();
    restoreNodes(snapshot);
    const original = snapshot.find((value) => value.id === item.id);
    const target = {
      x: mode === "move" ? clamp(original.x + dx, 0, GRID_COLUMNS - original.w) : original.x,
      y: mode === "move" ? Math.max(0, original.y + dy) : original.y,
      w: mode === "resize" ? clamp(original.w + dx, original.minW || 3, original.maxW || GRID_COLUMNS) : original.w,
      h: mode === "resize" ? clamp(original.h + dy, original.minH || 2, original.maxH || 12) : original.h,
    };
    state.engine.moveNode(node, { ...target, pack: true, resizing: mode === "resize" });
    for (const current of state.engine.nodes) {
      state.layouts[current.id] = {
        ...state.layouts[current.id],
        x: current.x,
        y: current.y,
        w: current.w,
        h: current.h,
      };
    }
    applyPositions();
    animateRects(before, { skipId: item.id, duration: state.drag ? 140 : 200 });
    if (!state.drag) {
      item.el.classList.add("is-moving");
      window.clearTimeout(state.moveTimer);
      state.moveTimer = window.setTimeout(() => item.el.classList.remove("is-moving"), 220);
    }
    state.dirty = true;
    updateToolbar();
  };

  const startPointer = (event, item, mode) => {
    if (!state.edit || event.button > 0) return;
    event.preventDefault();
    event.stopPropagation();
    const target = event.currentTarget;
    try {
      target.setPointerCapture(event.pointerId);
    } catch {}
    state.drag = {
      item,
      mode,
      pointerId: event.pointerId,
      target,
      startX: event.clientX,
      startY: event.clientY,
      origin: elementRect(item.el),
      originOffset: { left: item.el.offsetLeft, top: item.el.offsetTop },
      snapshot: snapshotNodes(),
      metrics: cellMetrics(),
      lastDx: 0,
      lastDy: 0,
    };
    item.el.classList.add("is-interacting");
    item.el.dataset.interaction = mode;
    applyPreview(state.drag, 0, 0);
    document.body.classList.add("dashboard-dragging");
  };

  const movePointer = (event) => {
    if (!state.drag || event.pointerId !== state.drag.pointerId) return;
    event.preventDefault();
    const drag = state.drag;
    const rawX = event.clientX - drag.startX;
    const rawY = event.clientY - drag.startY;
    state.pending = {
      dx: Math.round(rawX / drag.metrics.x),
      dy: Math.round(rawY / drag.metrics.y),
      rawX,
      rawY,
    };
    if (state.frame) return;
    state.frame = requestAnimationFrame(() => {
      state.frame = 0;
      const current = state.drag;
      const pending = state.pending;
      if (!current || !pending) return;
      if (pending.dx !== current.lastDx || pending.dy !== current.lastDy) {
        current.lastDx = pending.dx;
        current.lastDy = pending.dy;
        applyDrag(current.item, current.mode, pending.dx, pending.dy, current.snapshot);
      }
      applyPreview(current, pending.rawX, pending.rawY);
    });
  };

  const endPointer = (event) => {
    if (!state.drag || event.pointerId !== state.drag.pointerId) return;
    const drag = state.drag;
    try {
      drag.target.releasePointerCapture(event.pointerId);
    } catch {}
    if (state.frame) {
      cancelAnimationFrame(state.frame);
      state.frame = 0;
    }
    if (state.pending) {
      const first = elementRect(drag.item.el);
      clearPreview(drag.item.el);
      applyDrag(drag.item, drag.mode, state.pending.dx, state.pending.dy, drag.snapshot);
      animateRect(drag.item.el, first, elementRect(drag.item.el), 280);
    } else {
      clearPreview(drag.item.el);
    }
    state.drag = null;
    state.pending = null;
    document.body.classList.remove("dashboard-dragging");
    refreshPanel();
  };

  const handleKeydown = (event, item, mode) => {
    if (!state.edit) return;
    const directions = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    const delta = directions[event.key];
    if (!delta) return;
    event.preventDefault();
    const dx = event.shiftKey && mode === "resize" ? delta[0] : mode === "move" ? delta[0] : 0;
    const dy = event.shiftKey && mode === "resize" ? delta[1] : mode === "move" ? delta[1] : 0;
    if (mode === "resize" && !event.shiftKey) return;
    applyDrag(item, mode, dx, dy, snapshotNodes());
  };

  const updateToolbar = () => {
    const save = q("[data-edit-save]", state.toolbar);
    if (save) save.disabled = !state.dirty;
    const cancel = q("[data-edit-cancel]", state.toolbar);
    if (cancel) cancel.disabled = false;
  };

  const measureToolbar = () => {
    if (!state.toolbar || state.toolbar.hidden) return;
    const inner = q(".dashboard-edit-controls-inner", state.toolbar);
    if (inner) state.toolbar.style.setProperty("--toolbar-width", `${Math.ceil(inner.scrollWidth)}px`);
  };

  const setToolbarVisibility = () => {
    if (!state.toolbar) return;
    window.clearTimeout(state.toolbarTimer);
    if (state.edit) {
      state.toolbar.hidden = false;
      measureToolbar();
      window.requestAnimationFrame(() => {
        measureToolbar();
        state.toolbar.classList.add("is-open");
      });
    } else {
      state.toolbar.classList.remove("is-open");
      const duration = reducedMotion() ? 0 : 340;
      state.toolbarTimer = window.setTimeout(() => {
        if (!state.edit) state.toolbar.hidden = true;
      }, duration + 20);
    }
    const toggle = q("#dashboard-edit-toggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", state.edit ? "true" : "false");
      toggle.title = state.edit ? "Hide customisation" : "Show customisation";
      toggle.setAttribute("aria-label", state.edit ? "Hide customisation" : "Show customisation");
      toggle.classList.toggle("is-active", state.edit);
    }
    updateToolbar();
  };

  const createButton = (id, label, iconMarkup, attributes = {}) => {
    const button = document.createElement("button");
    button.type = "button";
    button.id = id;
    button.className = "dashboard-edit-button";
    button.innerHTML = iconMarkup;
    button.setAttribute("aria-label", label);
    button.title = label;
    for (const [key, value] of Object.entries(attributes)) {
      if (key === "data") {
        for (const [name, data] of Object.entries(value)) button.dataset[name] = data;
      } else {
        button.setAttribute(key, value);
      }
    }
    return button;
  };

  const ensureToolbar = () => {
    const style = q("#style");
    if (!style) return false;
    if (!q("#dashboard-edit-toggle", style)) {
      style.appendChild(createButton("dashboard-edit-toggle", "Show customisation", ICONS.edit));
    }
    if (!state.toolbar) {
      const toolbar = document.createElement("div");
      toolbar.className = "dashboard-edit-controls";
      toolbar.innerHTML = `
        <div class="dashboard-edit-controls-inner">
          <div class="edit-slider" title="Card transparency">
            <label for="edit-glass-transparency">Transparency</label>
            <input id="edit-glass-transparency" type="range" min="0" max="95" step="1" data-glass-transparency>
            <output data-glass-transparency-value>15%</output>
          </div>
          <div class="edit-slider" title="Card blur">
            <label for="edit-glass-blur">Blur</label>
            <input id="edit-glass-blur" type="range" min="0" max="24" step="1" data-glass-blur>
            <output data-glass-blur-value>0px</output>
          </div>
          ${createButton("dashboard-widgets-button", "Widgets", ICONS.layers, { data: { editOnly: "true" } }).outerHTML}
          ${createButton("dashboard-save-button", "Save layout", ICONS.save, { data: { editOnly: "true", editSave: "true" } }).outerHTML}
          ${createButton("dashboard-cancel-button", "Close customisation", ICONS.cancel, { data: { editOnly: "true", editCancel: "true" } }).outerHTML}
        </div>
      `;
      toolbar.hidden = true;
      style.appendChild(toolbar);
      state.toolbar = toolbar;

      q("#dashboard-edit-toggle").addEventListener("click", () => (state.edit ? exitEdit() : enterEdit()));
      const colorRoot = q("#color");
      if (colorRoot && !colorRoot.dataset.dashboardEditColor) {
        colorRoot.dataset.dashboardEditColor = "true";
        colorRoot.addEventListener("click", (event) => {
          const button = event.target.closest("button[data-color-name]");
          if (!button || !state.settings) return;
          const color = button.dataset.colorName;
          if (!PALETTE.includes(color) || color === state.settings.theme) return;
          state.settings.theme = color;
          if (state.edit) {
            applyTheme(color);
            state.dirty = true;
            updateToolbar();
          }
        });
      }
      q("[data-edit-save]", toolbar).addEventListener("click", save);
      q("[data-edit-cancel]", toolbar).addEventListener("click", cancel);
      q("[data-glass-transparency]", toolbar).addEventListener("input", (event) => {
        state.settings.glass.transparency = Number(event.target.value);
        updateRange(event.target);
        applyGlass(true);
        state.dirty = true;
        updateToolbar();
      });
      q("[data-glass-blur]", toolbar).addEventListener("input", (event) => {
        state.settings.glass.blur = Number(event.target.value);
        updateRange(event.target);
        applyGlass(true);
        state.dirty = true;
        updateToolbar();
      });
      q("#dashboard-widgets-button", toolbar).addEventListener("click", togglePanel);
    }

    syncControls();
    setToolbarVisibility();
    return true;
  };

  const updateRange = (input) => {
    if (!input) return;
    const min = Number(input.min) || 0;
    const max = Number(input.max) || 100;
    const value = Number(input.value);
    input.style.setProperty("--range-progress", `${((value - min) / (max - min)) * 100}%`);
  };

  const applyGlass = (immediate = false) => {
    const alpha = clamp(100 - state.settings.glass.transparency, 5, 100);
    const hoverAlpha = Math.min(100, alpha + 7);
    const root = document.documentElement;
    root.style.setProperty("--card-alpha", `${alpha}%`);
    root.style.setProperty("--card-hover-alpha", `${hoverAlpha}%`);
    root.style.setProperty(
      "--card-fill",
      `color-mix(in srgb, var(--md-sys-color-surface-container) ${alpha}%, transparent)`,
    );
    root.style.setProperty(
      "--card-fill-hover",
      `color-mix(in srgb, var(--md-sys-color-surface-container) ${hoverAlpha}%, transparent)`,
    );
    root.style.setProperty("--card-blur", `${state.settings.glass.blur}px`);
    if (immediate) {
      document.body.classList.add("glass-adjusting");
      window.clearTimeout(state.glassTimer);
      state.glassTimer = window.setTimeout(() => document.body.classList.remove("glass-adjusting"), 140);
    }
    const transparencyValue = q("[data-glass-transparency-value]", state.toolbar);
    const blurValue = q("[data-glass-blur-value]", state.toolbar);
    if (transparencyValue) transparencyValue.textContent = `${state.settings.glass.transparency}%`;
    if (blurValue) blurValue.textContent = `${state.settings.glass.blur}px`;
  };

  const applyTheme = (color) => {
    if (!PALETTE.includes(color)) return;
    const native = qa("#color button[data-color-name]").find((button) => button.dataset.colorName === color);
    if (native) native.click();
    else {
      const root = document.documentElement;
      root.classList.remove(...PALETTE.map((name) => `theme-${name}`));
      root.classList.add(`theme-${color}`);
      localStorage.setItem("theme-color", color);
    }
  };

  const syncControls = () => {
    if (!state.settings) return;
    const available = q("[data-available-only]");
    const transparency = q("[data-glass-transparency]", state.toolbar);
    const blur = q("[data-glass-blur]", state.toolbar);
    if (available) available.checked = state.settings.availableOnly;
    if (transparency) transparency.value = String(state.settings.glass.transparency);
    if (blur) blur.value = String(state.settings.glass.blur);
    updateRange(transparency);
    updateRange(blur);
    applyGlass();
  };

  const applyMobileOrder = () => {
    if (!state.grid) return;
    const order = state.settings.mobileOrder;
    for (const item of state.items) {
      const index = order.indexOf(item.id);
      item.el.style.setProperty("--mobile-order", String(index < 0 ? 999 : index + 1), "important");
    }
  };

  const refreshPanel = () => {
    if (!state.panel) return;
    for (const item of state.items) {
      const row = q(`[data-panel-id="${CSS.escape(item.id)}"]`, state.panel);
      if (!row) continue;
      const checkbox = q("input", row);
      checkbox.checked = !state.settings.hidden.includes(item.id);
      const status = q("[data-status-for]", row);
      status.textContent = isAvailable(item) ? "available" : "unavailable";
      status.dataset.available = isAvailable(item) ? "true" : "false";
    }
  };

  const ensurePanel = () => {
    if (state.panel) return;
    const panel = document.createElement("aside");
    panel.className = "dashboard-widget-panel";
    panel.id = "dashboard-widget-panel";
    panel.setAttribute("aria-label", "Dashboard widgets");
    panel.hidden = true;
    panel.innerHTML = '<div class="widget-panel-title">Widgets</div><div class="widget-panel-list"></div>';
    document.body.appendChild(panel);
    state.panel = panel;
  };

  const showPanel = () => {
    ensurePanel();
    window.clearTimeout(state.panelTimer);
    state.panel.hidden = false;
    window.requestAnimationFrame(() => state.panel.classList.add("is-open"));
  };

  const hidePanel = () => {
    if (!state.panel || state.panel.hidden) return;
    window.clearTimeout(state.panelTimer);
    state.panel.classList.remove("is-open");
    const duration = reducedMotion() ? 0 : 240;
    state.panelTimer = window.setTimeout(() => {
      if (!state.panel.classList.contains("is-open")) state.panel.hidden = true;
    }, duration + 20);
  };

  const togglePanel = () => {
    ensurePanel();
    const list = q(".widget-panel-list", state.panel);
    list.replaceChildren();

    const filterRow = document.createElement("label");
    filterRow.className = "widget-panel-row widget-panel-filter";
    const filterInput = document.createElement("input");
    filterInput.type = "checkbox";
    filterInput.dataset.availableOnly = "true";
    filterInput.checked = state.settings.availableOnly;
    filterInput.addEventListener("change", () => {
      state.settings.availableOnly = filterInput.checked;
      state.dirty = true;
      rebuild();
      if (state.edit) addHandles();
      updateToolbar();
    });
    const filterName = document.createElement("span");
    filterName.className = "widget-panel-name";
    filterName.textContent = "Show only available services";
    filterRow.append(filterInput, filterName);
    list.appendChild(filterRow);

    for (const item of state.items.slice().sort((a, b) => a.name.localeCompare(b.name))) {
      const row = document.createElement("label");
      row.className = "widget-panel-row";
      row.dataset.panelId = item.id;
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.dataset.widgetId = item.id;
      checkbox.checked = !state.settings.hidden.includes(item.id);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) state.settings.hidden = state.settings.hidden.filter((id) => id !== item.id);
        else if (!state.settings.hidden.includes(item.id)) state.settings.hidden.push(item.id);
        state.dirty = true;
        rebuild();
        if (state.edit) addHandles();
        updateToolbar();
      });
      const name = document.createElement("span");
      name.className = "widget-panel-name";
      name.textContent = item.name;
      const status = document.createElement("span");
      status.className = "widget-panel-status";
      status.dataset.statusFor = item.id;
      status.textContent = isAvailable(item) ? "available" : "unavailable";
      status.dataset.available = isAvailable(item) ? "true" : "false";
      row.append(checkbox, name, status);
      list.appendChild(row);
    }
    if (state.panel.hidden) showPanel();
    else hidePanel();
  };

  const enterEdit = () => {
    if (!state.ready || state.edit) return;
    state.edit = true;
    state.dirty = false;
    state.original = { settings: clone(state.settings), layouts: clone(state.layouts) };
    document.body.classList.add("dashboard-edit");
    ensureToolbar();
    addHandles();
    syncControls();
    setToolbarVisibility();
    updateToolbar();
  };

  const exitEdit = () => {
    if (!state.edit) return;
    if (state.dirty && !window.confirm("Discard unsaved dashboard changes?")) return;
    if (state.dirty && state.original) {
      state.settings = clone(state.original.settings);
      state.layouts = clone(state.original.layouts);
      applyTheme(state.settings.theme);
      syncControls();
      rebuild();
    }
    state.edit = false;
    state.dirty = false;
    disposeDrag();
    removeHandles();
    document.body.classList.remove("dashboard-edit");
    hidePanel();
    setToolbarVisibility();
  };

  const cancel = () => {
    if (!state.original) return exitEdit();
    state.settings = clone(state.original.settings);
    state.layouts = clone(state.original.layouts);
    applyTheme(state.settings.theme);
    state.dirty = false;
    syncControls();
    rebuild();
    removeHandles();
    state.edit = false;
    disposeDrag();
    document.body.classList.remove("dashboard-edit");
    hidePanel();
    setToolbarVisibility();
  };

  const serialize = () => ({
    version: 1,
    savedAt: new Date().toISOString(),
    settings: clone(state.settings),
    items: state.items.map((item) => {
      const rect = state.layouts[item.id] || defaultFor(item.id);
      return {
        id: item.id,
        name: item.name,
        x: rect.x,
        y: rect.y,
        w: rect.w,
        h: rect.h,
        hidden: state.settings.hidden.includes(item.id),
        available: isAvailable(item),
      };
    }),
  });

  const save = async () => {
    const payload = serialize();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {}
    try {
      await fetch(API_URL, {
        method: "POST",
        headers: apiHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(payload),
      });
    } catch {}
    state.saved = payload;
    state.original = { settings: clone(state.settings), layouts: clone(state.layouts) };
    state.dirty = false;
    state.edit = false;
    disposeDrag();
    removeHandles();
    document.body.classList.remove("dashboard-edit");
    hidePanel();
    setToolbarVisibility();
  };

  const loadSaved = async () => {
    let incoming = readLocal();
    try {
      const response = await fetch(API_URL, { cache: "no-store", headers: apiHeaders() });
      if (response.ok) incoming = await response.json();
    } catch {}
    const normalized = normalize(incoming);
    state.layouts = normalized.layouts;
    state.settings = normalized.settings;
    state.saved = incoming;
    rebuild();
    syncControls();
  };

  const setup = async () => {
    try {
      await loadScript("/launchly/editmode/gridstack-all.js?v=1");
    } catch {
      return;
    }
    if (!ensureGrid() || !ensureToolbar()) {
      window.setTimeout(setup, 200);
      return;
    }
    state.items = discover();
    state.ready = true;
    await loadSaved();

    document.addEventListener("pointermove", movePointer, { passive: false });
    document.addEventListener("pointerup", endPointer);
    document.addEventListener("pointercancel", endPointer);
    window.addEventListener("resize", () => {
      measureToolbar();
      measureItems();
      if (state.drag) state.drag.metrics = cellMetrics();
    });
    document.addEventListener("keydown", (event) => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement && (target.matches("input, textarea, select") || target.isContentEditable);
      if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "e" || event.key === "E") {
        event.preventDefault();
        state.edit ? exitEdit() : enterEdit();
      }
      if (event.key === "Escape" && state.edit) {
        event.preventDefault();
        exitEdit();
      }
    });

    const observer = new MutationObserver((records) => {
      if (records.some((record) => record.addedNodes.length || record.removedNodes.length)) refresh();
    });
    observer.observe(q("#inner_wrapper") || document.body, { childList: true, subtree: true });
    new MutationObserver(() => syncControls()).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.__homepageDashboardEdit = {
      loading: false,
      enter: enterEdit,
      exit: exitEdit,
      save,
      refresh,
      debug: () => ({
        ready: state.ready,
        edit: state.edit,
        dirty: state.dirty,
        handles: qa(".dashboard-edit-handle").length,
        items: state.items.map((item) => ({
          id: item.id,
          available: isAvailable(item),
          visible: isVisible(item),
          size: {
            w: item.el.style.getPropertyValue("--item-w"),
            h: item.el.style.getPropertyValue("--item-h"),
          },
          layout: { ...state.layouts[item.id] },
        })),
        settings: clone(state.settings),
      }),
    };
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup, { once: true });
  else setup();
})();
