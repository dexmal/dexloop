"use strict";
(() => {
  const overview = document.querySelector('[data-figure-slide="1"]');
  const architecture = document.querySelector('[data-figure-slide="2"]');
  window.DArkFigureMotion?.setupOverview(
    overview?.querySelector("[data-figure-stage]"),
    overview,
  );
  const slideRoots = [
    ...document.querySelectorAll('.figure-player[data-figure-slide="3"]'),
  ];
  const dialog = document.querySelector("[data-figure-dialog]");
  const fullImage = dialog?.querySelector("[data-figure-full-image]");
  const dialogScroll = dialog?.querySelector("[data-figure-scroll]");
  const dialogTitle = dialog?.querySelector("[data-figure-dialog-title]");
  const zoomValue = dialog?.querySelector("[data-figure-zoom-value]");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const duration = 11500;
  const figures = {
    1: {
      width: 5200,
      height: 3224,
      en: "Research overview",
      zh: "研究概览",
      alt: "DexLoop research overview, Figure 1 from the paper",
    },
    2: {
      width: 4880,
      height: 2739,
      en: "Robot and cloud system architecture",
      zh: "机器人与云端系统架构",
      alt: "DexLoop robot and cloud system architecture, Figure 2 from the paper",
    },
    3: {
      width: 4401,
      height: 2283,
      en: "Control and learning loop",
      zh: "控制与学习闭环",
      alt: "DexLoop control and learning loop, Figure 3 from the paper",
    },
  };
  let zoom = 1;
  let dialogController = null;
  let dialogOpener = null;
  let returnScroll = null;
  const isZh = () => document.documentElement.lang.startsWith("zh");

  const applyZoom = () => {
    if (!dialog || !dialogController || !fullImage || !dialogScroll) return;
    const figure = dialogController.figure;
    const fit = Math.min(
      (dialogScroll.clientWidth - 32) / figure.width,
      (dialogScroll.clientHeight - 32) / figure.height,
      1,
    );
    fullImage.style.width = `${Math.round(figure.width * fit * zoom)}px`;
    fullImage.style.height = "auto";
    if (zoomValue) zoomValue.textContent = `${Math.round(zoom * 100)}%`;
  };

  const localizeNode = (container) => {
    const lang = isZh() ? "zh" : "en";
    container.querySelectorAll("[data-fig-en]").forEach((el) => {
      el.textContent = el.dataset[`fig${lang === "zh" ? "Zh" : "En"}`];
    });
    container.querySelectorAll("[data-fig-en-aria]").forEach((el) => {
      el.setAttribute(
        "aria-label",
        el.dataset[`fig${lang === "zh" ? "Zh" : "En"}Aria`],
      );
    });
  };
  [overview, architecture].forEach((root) => {
    if (root) localizeNode(root);
  });
  const openFigure = (figure, src, opener, controller = null) => {
    if (!dialog || !fullImage || !dialogScroll || dialog.open) return;
    dialogController = controller || { figure };
    dialogOpener = opener;
    returnScroll = { x: window.scrollX, y: window.scrollY };
    zoom = 1;
    dialogScroll.scrollTo(0, 0);
    fullImage.width = figure.width;
    fullImage.height = figure.height;
    fullImage.alt = figure.alt;
    fullImage.src = src;
    if (dialogTitle) dialogTitle.textContent = figure[isZh() ? "zh" : "en"];
    if (controller) window.DArkFigureMotion?.clear(controller.stage);
    dialog.showModal();
    applyZoom();
    controller?.syncPlay();
  };
  [overview, architecture].forEach((root) => {
    const link = root?.querySelector(".figure-slide-full");
    if (!link) return;
    link.addEventListener("click", (event) => {
      if (!dialog || !fullImage || !dialogScroll) return;
      event.preventDefault();
      openFigure(figures[Number(root.dataset.figureSlide)], link.href, link);
    });
  });
  if (!slideRoots.length) return;

  const controllers = slideRoots.map((root) => {
    const number = Number(root.dataset.figureSlide);
    const figure = figures[number];
    const stage = root.querySelector("[data-figure-stage]");
    const image = root.querySelector("[data-figure-image]");
    const status = root.querySelector("[data-figure-status]");
    const statusText = root.querySelector("[data-figure-status-text]");
    const retryButton = root.querySelector("[data-figure-retry]");
    const playButton = root.querySelector("[data-figure-play]");
    const playIcon = root.querySelector("[data-figure-play-icon]");
    const playLabel = root.querySelector("[data-figure-play-label]");
    const expandButton = root.querySelector("[data-figure-expand]");
    const seek = root.querySelector("[data-figure-seek]");

    let progress = reduced.matches ? 0.92 : 0;
    let lastTime = 0;
    let userPaused = reduced.matches;
    let imageState = "loading";
    let imageRequest = 0;
    let loadTimer = 0;
    let imageListeners;
    let retryCount = 0;
    let loadedUrl = "";
    let layerState = "loading";
    let frameId = 0;
    let near = false;

    stage.style.aspectRatio = `${figure.width} / ${figure.height}`;
    root.dataset.figure = String(number);

    const active = () => {
      const rect = root.getBoundingClientRect();
      return (
        rect.bottom > 0 &&
        rect.top < innerHeight &&
        !document.hidden &&
        !dialog?.open &&
        !userPaused &&
        imageState === "ready" &&
        layerState === "ready"
      );
    };

    const updateStatus = () => {
      root.dataset.imageState = imageState;
      root.dataset.layerState = layerState;
      status.hidden =
        (imageState === "ready" && layerState !== "error") ||
        imageState === "loading";
      if (imageState === "error") {
        statusText.textContent = isZh()
          ? "图片加载失败"
          : "Figure could not load";
        retryButton.hidden = false;
      } else if (imageState === "loading-visible") {
        status.hidden = false;
        statusText.textContent = isZh() ? "正在加载图片…" : "Loading figure…";
        retryButton.hidden = true;
      } else if (layerState === "error") {
        statusText.textContent = isZh()
          ? "动画加载失败，显示原图"
          : "Animation could not load; showing original figure";
        retryButton.hidden = false;
      }
    };

    const frame = (time) => {
      frameId = 0;
      if (!active()) {
        lastTime = 0;
        syncPlay();
        return;
      }
      if (lastTime) progress += Math.min(time - lastTime, 100) / duration;
      if (progress >= 1) progress %= 1;
      paint();
      lastTime = time;
      frameId = requestAnimationFrame(frame);
    };

    const syncPlay = () => {
      const playing = active();
      root.dataset.playing = String(playing);
      playButton.disabled = imageState !== "ready" || layerState !== "ready";
      seek.disabled = playButton.disabled;
      expandButton.disabled = imageState !== "ready";
      playIcon.textContent = playing ? "Ⅱ" : "▶";
      playLabel.textContent = isZh()
        ? playing
          ? "暂停"
          : "播放"
        : playing
          ? "Pause"
          : "Play";
      playButton.setAttribute(
        "aria-label",
        playButton.dataset[
          `fig${isZh() ? "Zh" : "En"}Aria${playing ? "Pause" : "Play"}`
        ],
      );
      if (playing && !frameId) frameId = requestAnimationFrame(frame);
      if (!playing && frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
        lastTime = 0;
      }
    };

    const onLayerStatus = (state) => {
      layerState = state;
      updateStatus();
      syncPlay();
    };

    const paint = () => {
      seek.value = String(Math.round(progress * 1000));
      seek.style.setProperty("--figure-progress", `${progress * 100}%`);
      if (imageState === "ready" && window.DArkFigureMotion) {
        window.DArkFigureMotion.render(stage, number, progress, onLayerStatus);
      }
    };

    const loadImage = (retry = false) => {
      clearTimeout(loadTimer);
      imageListeners?.abort();
      imageListeners = new AbortController();
      const request = ++imageRequest;
      imageState = "loading";
      layerState = "loading";
      window.DArkFigureMotion?.clear(stage);
      loadedUrl = "";
      updateStatus();
      syncPlay();
      const baseSrc =
        image.dataset.src || `./assets/media/report/figure-${number}.webp`;
      const src = `${baseSrc}${retry ? `${baseSrc.includes("?") ? "&" : "?"}retry=${++retryCount}` : ""}`;
      const requestedUrl = new URL(src, document.baseURI).href;
      const finish = (state) => {
        if (request !== imageRequest || image.src !== requestedUrl) return;
        clearTimeout(loadTimer);
        imageState = state;
        lastTime = 0;
        if (state === "ready") loadedUrl = requestedUrl;
        updateStatus();
        syncPlay();
        if (state === "ready") {
          paint();
        }
      };
      image.addEventListener("load", () => finish("ready"), {
        signal: imageListeners.signal,
      });
      image.addEventListener("error", () => finish("error"), {
        signal: imageListeners.signal,
      });
      image.src = src;
      delete image.dataset.src;
      if (image.complete) finish(image.naturalWidth ? "ready" : "error");
      if (imageState === "loading")
        loadTimer = setTimeout(() => {
          if (request === imageRequest && imageState === "loading") {
            imageState = "loading-visible";
            updateStatus();
          }
        }, 350);
    };

    retryButton.addEventListener("click", () => {
      if (imageState === "error") {
        loadImage(true);
      } else if (layerState === "error") {
        layerState = "loading";
        updateStatus();
        syncPlay();
        window.DArkFigureMotion?.retry(stage, number, progress, onLayerStatus);
      }
    });
    playButton.addEventListener("click", () => {
      userPaused = !userPaused;
      lastTime = 0;
      syncPlay();
    });
    seek.addEventListener("input", () => {
      progress = Number(seek.value) / 1000;
      lastTime = 0;
      paint();
    });
    expandButton.addEventListener("click", () => {
      if (imageState !== "ready" || !dialog || !fullImage) return;
      openFigure(figure, loadedUrl, expandButton, ctrl);
    });

    const ctrl = {
      root,
      figure,
      stage,
      paint,
      syncPlay,
      localize: () => {
        localizeNode(root);
        updateStatus();
        syncPlay();
      },
      onReducedChange: () => {
        if (reduced.matches) userPaused = true;
        lastTime = 0;
        syncPlay();
      },
      onVisibilityChange: () => {
        lastTime = 0;
        syncPlay();
      },
      setNear: () => {
        if (near) return;
        near = true;
        loadImage();
      },
    };

    ctrl.localize();
    return ctrl;
  });

  if (dialog) {
    localizeNode(dialog);
    dialog
      .querySelector("[data-figure-close]")
      ?.addEventListener("click", () => dialog.close());
    dialog
      .querySelector("[data-figure-zoom-in]")
      ?.addEventListener("click", () => {
        zoom = Math.min(zoom * 1.5, 8);
        applyZoom();
      });
    dialog
      .querySelector("[data-figure-zoom-out]")
      ?.addEventListener("click", () => {
        zoom = Math.max(zoom / 1.5, 1);
        applyZoom();
      });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      dialogController?.paint?.();
      dialogController?.syncPlay?.();
      dialogController = null;
      dialogOpener?.focus({ preventScroll: true });
      if (returnScroll)
        window.scrollTo({ ...returnScroll, behavior: "instant" });
      dialogOpener = null;
      returnScroll = null;
    });
  }

  window.addEventListener("resize", () => {
    if (dialog?.open) applyZoom();
  });

  new MutationObserver(() => {
    [overview, architecture].forEach((root) => {
      if (root) localizeNode(root);
    });
    controllers.forEach((ctrl) => ctrl.localize());
    if (dialog) {
      localizeNode(dialog);
      if (dialogController && dialogTitle) {
        dialogTitle.textContent = dialogController.figure[isZh() ? "zh" : "en"];
      }
    }
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });

  reduced.addEventListener?.("change", () =>
    controllers.forEach((ctrl) => ctrl.onReducedChange()),
  );
  document.addEventListener("visibilitychange", () =>
    controllers.forEach((ctrl) => ctrl.onVisibilityChange()),
  );
  if (typeof IntersectionObserver === "function") {
    const preload = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            controllers.find((ctrl) => ctrl.root === entry.target)?.setNear();
        });
      },
      { rootMargin: "100% 0px" },
    );
    controllers.forEach((ctrl) => preload.observe(ctrl.root));
    const visibility = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        controllers
          .find((ctrl) => ctrl.root === entry.target)
          ?.onVisibilityChange();
      });
    });
    controllers.forEach((ctrl) => visibility.observe(ctrl.root));
  } else {
    const checkViewport = () => {
      controllers.forEach((ctrl) => {
        const rect = ctrl.root.getBoundingClientRect();
        if (rect.bottom > -innerHeight && rect.top < innerHeight * 2)
          ctrl.setNear();
        ctrl.onVisibilityChange();
      });
    };
    window.addEventListener("scroll", checkViewport, { passive: true });
    window.addEventListener("resize", checkViewport);
    checkViewport();
  }
  document.documentElement.classList.add("has-figure-player");
})();
