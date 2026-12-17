/* Figure 3 playback and the one-time overview chart reveal use report artwork. */
(() => {
  "use strict";

  const states = new WeakMap();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let manifestPromise = null;
  let manifestData = null;
  let retrySerial = 0;

  function loadManifest() {
    if (manifestData) return Promise.resolve(manifestData);
    if (!manifestPromise) {
      manifestPromise = fetch("./assets/media/report/layers/manifest.json")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          manifestData = data;
          if (!data) manifestPromise = null;
          return data;
        })
        .catch(() => {
          manifestPromise = null;
          return null;
        });
    }
    return manifestPromise;
  }

  function clamp01(v) {
    return v <= 0 ? 0 : v >= 1 ? 1 : v;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function applyLayer(item, p, cycleFade) {
    const { el, anim, start, end } = item;
    if (anim === "static") {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.clipPath = "none";
      return;
    }

    const raw = clamp01((p - start) / Math.max(0.001, end - start));
    if (raw <= 0) {
      el.style.opacity = "0";
      return;
    }

    const e = easeOutCubic(raw);
    const eSoft = easeOutQuart(raw);
    const alpha = Math.min(1, raw * 4.5) * cycleFade;

    switch (anim) {
      case "fade":
        el.style.opacity = String(e * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = "none";
        break;
      case "rise":
        el.style.opacity = String(alpha);
        el.style.transform = `translate3d(0, ${(1 - eSoft) * 14}px, 0)`;
        el.style.clipPath = "none";
        break;
      case "fade-up":
        el.style.opacity = String(alpha);
        el.style.transform = `translate3d(0, ${(1 - e) * 7}px, 0)`;
        el.style.clipPath = "none";
        break;
      case "slide-right":
        el.style.opacity = String(alpha);
        el.style.transform = `translate3d(${-(1 - eSoft) * 18}px, 0, 0)`;
        el.style.clipPath = "none";
        break;
      case "pop":
        el.style.opacity = String(alpha);
        el.style.transform = `scale(${0.9 + 0.1 * eSoft})`;
        el.style.clipPath = "none";
        break;
      case "grow-up":
        el.style.opacity = String(Math.min(1, raw * 6) * cycleFade);
        el.style.transform = `scaleY(${Math.max(0.001, eSoft)})`;
        el.style.clipPath = "none";
        break;
      case "wipe-right":
        el.style.opacity = String(Math.min(1, raw * 7) * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = `inset(0 ${(1 - e) * 100}% 0 0)`;
        break;
      case "wipe-left":
        el.style.opacity = String(Math.min(1, raw * 7) * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = `inset(0 0 0 ${(1 - e) * 100}%)`;
        break;
      case "wipe-down":
        el.style.opacity = String(Math.min(1, raw * 7) * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = `inset(0 0 ${(1 - e) * 100}% 0)`;
        break;
      case "wipe-up":
        el.style.opacity = String(Math.min(1, raw * 7) * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = `inset(${(1 - e) * 100}% 0 0 0)`;
        break;
      default:
        el.style.opacity = String(e * cycleFade);
        el.style.transform = "none";
        el.style.clipPath = "none";
        break;
    }
  }

  function paintState(state, progress) {
    if (!state.ready) return;
    const p = reduced.matches ? 0.92 : clamp01(Number(progress) || 0);
    // Build smoothly 0..0.90, hold complete figure 0.90..0.955, gently dissolve 0.955..1.00
    const cycleFade =
      p < 0.955 ? 1 : 1 - easeInOutQuad(clamp01((p - 0.955) / 0.045));
    for (let i = 0; i < state.items.length; i++) {
      applyLayer(state.items[i], p, cycleFade);
    }
  }

  function mount(stage, number, spec, progress, onStatus, retry) {
    const host = document.createElement("div");
    host.className = "fig-layers-host";
    host.setAttribute("aria-hidden", "true");

    const state = {
      number,
      host,
      items: [],
      ready: false,
      lastProgress: progress,
      aborted: false,
      onStatus,
      status: "loading",
    };

    const readyPromises = [];
    for (const layer of spec.layers) {
      const img = document.createElement("img");
      img.className = `fig-layer fig-anim-${layer.anim}`;
      img.alt = "";
      img.draggable = false;
      img.style.left = `${layer.x}%`;
      img.style.top = `${layer.y}%`;
      img.style.width = `${layer.w}%`;
      img.style.height = `${layer.h}%`;
      if (layer.anim === "grow-up") {
        img.style.transformOrigin = "center bottom";
      } else if (layer.anim === "pop") {
        img.style.transformOrigin = "center center";
      }
      img.src = retry
        ? `${layer.src}${layer.src.includes("?") ? "&" : "?"}retry=${retry}`
        : layer.src;
      const p =
        typeof img.decode === "function"
          ? img.decode().then(
              () => img.naturalWidth > 0,
              () => false,
            )
          : new Promise((resolve) => {
              img.addEventListener(
                "load",
                () => resolve(img.naturalWidth > 0),
                { once: true },
              );
              img.addEventListener("error", () => resolve(false), {
                once: true,
              });
              if (img.complete) resolve(img.naturalWidth > 0);
            });
      readyPromises.push(p);
      host.appendChild(img);
      state.items.push({
        el: img,
        anim: layer.anim,
        start: layer.start,
        end: layer.end,
      });
    }

    states.set(stage, state);
    Promise.all(readyPromises).then((results) => {
      if (state.aborted) return;
      if (results.includes(false)) {
        state.status = "error";
        state.onStatus?.("error");
        return;
      }
      state.ready = true;
      paintState(state, state.lastProgress);
      stage.appendChild(host);
      stage.classList.add("is-layered");
      state.status = "ready";
      state.onStatus?.("ready");
    });
    return state;
  }

  function render(stage, number, progress, onStatus, retry = 0) {
    if (!stage || number !== 3) return;
    const existing = states.get(stage);
    if (existing && existing.number === number) {
      existing.lastProgress = progress;
      if (onStatus) existing.onStatus = onStatus;
      paintState(existing, progress);
      if (existing.status === "error") onStatus?.("error");
      return;
    }
    if (existing) clear(stage);

    const placeholder = {
      number,
      host: null,
      items: [],
      ready: false,
      lastProgress: progress,
      aborted: false,
      status: "loading",
      onStatus,
    };
    states.set(stage, placeholder);

    loadManifest().then((data) => {
      if (placeholder.aborted || states.get(stage) !== placeholder) return;
      const spec = data && data[String(number)];
      if (!spec || !spec.layers?.length) {
        placeholder.status = "error";
        placeholder.onStatus?.("error");
        return;
      }
      mount(
        stage,
        number,
        spec,
        placeholder.lastProgress,
        placeholder.onStatus,
        retry,
      );
    });
  }

  function retry(stage, number, progress, onStatus) {
    clear(stage);
    render(stage, number, progress, onStatus, ++retrySerial);
  }

  function clear(stage) {
    const state = states.get(stage);
    if (state) {
      state.aborted = true;
      if (state.host) state.host.remove();
      states.delete(stage);
    }
    stage?.classList.remove("is-layered");
  }

  function setupOverview(stage, root) {
    if (
      !stage ||
      !root ||
      reduced.matches ||
      !("IntersectionObserver" in window)
    )
      return;

    let inView = false;
    let played = false;
    let ready = false;
    let host = null;
    const trigger = document.createElement("span");
    trigger.className = "fig-overview-trigger";
    trigger.setAttribute("aria-hidden", "true");
    stage.appendChild(trigger);
    const start = () => {
      if (!inView || !ready || !host || played || reduced.matches) return;
      played = true;
      observer.disconnect();
      trigger.remove();
      host.classList.add("is-playing");
    };
    const observer = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        start();
      },
      { threshold: 0.1 },
    );
    observer.observe(trigger);

    const loadLayers = async () => {
      const data = await loadManifest();
      if (reduced.matches || !data?.["1"]?.layers) return;
      const wanted = /^(10|11|12|13|14|15|16|17|18|19)-/;
      const layers = data["1"].layers.filter((layer) =>
        wanted.test(layer.src.split("/").pop()),
      );
      if (layers.length !== 10) return;
      const pending = document.createElement("div");
      pending.className = "fig-overview-host";
      pending.setAttribute("aria-hidden", "true");
      const images = layers.map((layer) => {
        const img = document.createElement("img");
        img.className = layer.src.includes("-bars.")
          ? "fig-overview-layer fig-overview-bar"
          : "fig-overview-layer";
        img.alt = "";
        img.draggable = false;
        img.style.left = `${layer.x}%`;
        img.style.top = `${layer.y}%`;
        img.style.width = `${layer.w}%`;
        img.style.height = `${layer.h}%`;
        img.src = layer.src;
        pending.appendChild(img);
        return img;
      });
      const results = await Promise.all(
        images.map((img) =>
          img.decode().then(
            () => true,
            () => false,
          ),
        ),
      );
      if (reduced.matches || results.includes(false)) return;
      host = pending;
      host.addEventListener("animationend", (event) => {
        if (event.target.matches(".fig-overview-bar")) {
          event.target.style.transform = "scaleY(1)";
        }
      });
      stage.appendChild(host);
      ready = true;
      requestAnimationFrame(start);
    };
    const preload = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        preload.disconnect();
        loadLayers();
      },
      { rootMargin: "0px" },
    );
    preload.observe(root);
  }

  window.DArkFigureMotion = { render, retry, clear, setupOverview };
})();
