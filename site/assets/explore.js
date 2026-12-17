(() => {
  const copy = {
    en: {
      nav: "Explore",
      clips: "18 REAL-ROBOT VIDEOS",
      cta: "Explore the robot tasks ↗",
      eyebrow: "EXPLORE DexLoop",
      title: "One robot. A world of tasks.",
      deck: "Choose a task. Watch Dexmal Mirror bring its story to the table, then explore the recorded robot demonstration.",
      invite: "Pick a task. See it in motion.",
      note: "Explore 12 tasks in 3D and watch 18 recorded robot clips.",
      launch: "Enter the interactive scene ↗",
      direct: "Go straight to the videos →",
      scene: "Dexmal Mirror · Interactive task explorer",
      close: "Close scene",
      caption: "3D interaction · Recorded demonstrations · No robot connection",
      results: "Read the evaluation results →",
      pause: "Pause motion",
      resume: "Resume motion",
      "arch.modeArk": "DexLoop · Online Async",
      "arch.modeBatch": "Compare · Sequential Rounds",
      "arch.fleetTitle": "ROBOT FLEET · CLICK AN EMBODIMENT",
      "arch.serverTitle": "DexLoop SERVER · SHARED GPU SERVICES",
      "arch.pipeObs": "RGB + joints",
      "arch.pipeAct": "Action chunks",
      "arch.pipeTraj": "FIFO clips",
      "arch.rolloutSub": "3-state bridge · CUDA Graphs & Triton",
      "arch.replaySub": "Task quotas · recency-weighted mixed pool",
      "arch.learnerSub": "FSDP updates · bucketed NCCL publish",
      "arch.detail.mirror":
        "Dexmal Mirror · Local DexLoop Client Gateway enforces two-stage 14-DoF bounds, Wilks clean-prefix RTC, and streams 3-view RGB & takeover clips across 1–16 units.",
      "arch.detail.aloha":
        "ALOHA · Standardized D-DoF Embodiment Adapter plugs bimanual manipulators into the same DexLoop Gateway contract without altering cloud training code.",
      "arch.detail.apex":
        "Dexmal Apex · Wheeled bimanual platform connects via isolated Environment Bridge (3-state circuit breaker <1 ms fallback) to shared cloud GPUs.",
      "arch.detail.huaqin":
        "Huaqin F1 · Elastic Fleet Coordinator maps dynamic workstation registrations & standby hot-plug slots without interrupting multi-GPU cloud training.",
      "arch.detail.rollout":
        "Rollout Engine · Serves versioned πv snapshots for DM0.5 (4.49B, 60s memory) with bounded CUDA Graphs and Triton fusions.",
      "arch.detail.replay":
        "Mixed Replay Engine · Sequence-ordered FIFO merges live HIL recovery clips with offline seed demos under per-task quotas and quality metadata filtering.",
      "arch.detail.learner":
        "Policy Learner · Trains flow-matching policies with quality-suffix CFG (β = 2.0) on H200 GPUs (up to 131.95 samples/s) and swaps πv+1 atomically at chunk boundaries.",
      "arch.batchKicker":
        "TRADITIONAL SEQUENTIAL ROUNDS · 15.5–33.0 H TURNAROUND",
      "arch.b1": "Collect demos (8h)",
      "arch.b2": "Offline train π",
      "arch.b3": "Deploy & evaluate",
      "arch.b4": "Wait for next round",
      "arch.batchNote":
        "Sequential SFT + HG-DAgger alternates active and idle intervals (15.5–33.0 h/task, 8.0 h operator time). Full DexLoop overlaps collection and training in a 4.0 h budget (3.9–8.3× faster, +10–25 pp SR).",
      "mech.policy":
        "POLICY: Proposals echo pre-capture token φexp = φcurr, pass 2-stage joint/delta clamping & Wilks clean-prefix RTC, and journal before actuation (13.06–13.69 ms).",
      "mech.human":
        "HUMAN: Single-step takeover halts policy at SDK boundary, increments authority version to reject in-flight chunks, and streams a positive recovery clip.",
      "mech.stop":
        "STOP: Immediately holds pose safely on out-of-range state, late reply, or crash restart; STOP intervals are excluded from replay ingestion.",
      "loop.d1":
        "Interact: 1–16 robots run concurrent 30 Hz rollouts with edge RTC while operators intervene locally without stalling the fleet.",
      "loop.d2":
        "Mixed Replay: Authority transitions segment autonomous prefixes and human recovery clips under task-balanced quotas (e.g. 30%/70% for 4→8 expansion).",
      "loop.d3":
        "Optimize: Clip quality grades append as text suffixes (30% dropout) to guide flow-matching CFG (β = 2.0) without modifying the base loss.",
      "loop.d4":
        "Publish: Learner rank 0 broadcasts bucketed NCCL weights; Rollout swaps πv+1 atomically at action-chunk boundaries.",
    },
    zh: {
      nav: "交互体验",
      clips: "18 段实机任务视频",
      cta: "探索机器人任务 ↗",
      eyebrow: "探索 DexLoop",
      title: "一台机器人，走进多种任务。",
      deck: "选择一个任务，让 Dexmal Mirror 将它带到你面前，再观看录制的机器人演示。",
      invite: "选一个任务，看它动起来。",
      note: "在 3D 工作台探索 12 项任务，观看 18 段实机视频。",
      launch: "进入交互场景 ↗",
      direct: "直接观看视频 →",
      scene: "Dexmal Mirror · 任务交互体验",
      close: "关闭场景",
      caption: "3D 交互动画 · 录制演示 · 无真机连接",
      results: "查看评测结果 →",
      pause: "暂停动态效果",
      resume: "继续动态效果",
      "arch.modeArk": "DexLoop · 在线异步架构",
      "arch.modeBatch": "对比 · 传统串行轮次",
      "arch.fleetTitle": "异构机器人车队 · 点击切换本体",
      "arch.serverTitle": "DexLoop 服务端 · 共享 GPU 引擎",
      "arch.pipeObs": "RGB + 关节",
      "arch.pipeAct": "动作块下发",
      "arch.pipeTraj": "FIFO 片段",
      "arch.rolloutSub": "三态熔断桥 · CUDA Graph & Triton",
      "arch.replaySub": "任务配额 · 近因加权混合池",
      "arch.learnerSub": "持续 FSDP 更新 · 分桶 NCCL 切权",
      "arch.detail.mirror":
        "Dexmal Mirror · 本地 DexLoop Client Gateway 执行两阶段 14-DoF 限幅与 Wilks 边缘 RTC，支撑 1–16 台真机三视角 RGB 与接管片段并发回传。",
      "arch.detail.aloha":
        "ALOHA · 标准化 D-DoF 本体适配器接入统一 DexLoop Gateway 契约，无需改动云端训练栈即可复用混合回放与策略引擎。",
      "arch.detail.apex":
        "Dexmal Apex · 轮式双臂平台经由逐机隔离 Environment Bridge（三态熔断器 <1 ms 降级返回）接入共享云端 GPU 服务。",
      "arch.detail.huaqin":
        "Huaqin F1 · Fleet Coordinator 将动态注册工位映射至弹性槽位，支持训练中途故障重连与备机热插拔（如 4→8 任务在线扩展）。",
      "arch.detail.rollout":
        "Rollout Engine · 统一原始动作契约支持 DM0.5（4.49B，60s 记忆），结合有界 CUDA Graph 与 Triton 算子融合低延迟推理。",
      "arch.detail.replay":
        "Mixed Replay Engine · 序列保序 FIFO 融合在线人工恢复片段与离线种子数据，支持按任务配额采样与元数据级质量预过滤（仅 +0.018 ms/批）。",
      "arch.detail.learner":
        "Policy Learner · 基于质量后缀条件 CFG（β = 2.0）在 H200 集群持续优化（峰值 131.95 样本/秒），经分桶 NCCL 在动作块边界原子发布 πv+1。",
      "arch.batchKicker": "传统串行离线轮次 · 单任务周转 15.5–33.0 小时",
      "arch.b1": "集中采集 (8h)",
      "arch.b2": "离线训练 π",
      "arch.b3": "部署并评测",
      "arch.b4": "等待下一轮重采",
      "arch.batchNote":
        "传统迭代 SFT + HG-DAgger 采集与训练交替空闲（耗时 15.5–33.0 h，人工采集 8.0 h）；Full DexLoop 在 4.0 h 预算内并发完成采集与云端更新（周转提速 3.9–8.3×，成功率高出 10–25 pp）。",
      "mech.policy":
        "POLICY 自主执行：云端建议须回显采前版本令牌 φexp = φcurr，经两阶段位置/增量限幅与 Wilks 边缘 RTC 调度，先写持久化日志后下发（中位 13.06–13.69 ms）。",
      "mech.human":
        "HUMAN 单步接管：操作员在单步 SDK 边界原子夺回本地控制权，递增版本号作废在途云端动作块，并将纠偏片段标为正向恢复等级流式入库。",
      "mech.stop":
        "STOP 安全保持：遇越界状态、推理超时或崩溃重启立即进入安全 STOP 保持位姿；STOP 区间被严格剔除，绝不进入训练回放池。",
      "loop.d1":
        "并发交互：1–16 台真机在边缘 RTC 协同下执行 30 Hz 在线 rollout，操作员局部接管纠偏不中断其余工位。",
      "loop.d2":
        "混合回放：按控制权边界自动切分自主前缀与人工恢复片段，配合任务配额（如 4→8 扩展的 30%/70% 配比）抑制遗忘。",
      "loop.d3":
        "策略优化：片段质量等级作为文本后缀附加（30% 随机丢弃），在推理阶段以 CFG（β = 2.0）引导流速度场。",
      "loop.d4":
        "原子发布：Learner rank 0 经分桶 NCCL 广播新权重 πv+1，推理副本在动作块边界无感切换。",
    },
  };

  const preview = document.getElementById("explore-preview"),
    live = document.getElementById("explore-live"),
    host = document.getElementById("explore-frame"),
    launch = document.getElementById("launch-explorer");
  let frame = null;
  let selectedArchNode = "mirror";
  let selectedMechState = "policy";
  let selectedLoopStep = "1";

  const language = () => (document.documentElement.lang === "zh" ? "zh" : "en");
  const motion = document.getElementById("replay-intro");
  window.arkMotionPaused = matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const pause = motion.cloneNode(true);
  pause.removeAttribute("id");
  pause.removeAttribute("data-i18n");
  motion.replaceWith(pause);

  function sync() {
    const lang = language();
    document.querySelectorAll("[data-copy]").forEach((el) => {
      const val = copy[lang][el.dataset.copy];
      if (val !== undefined) el.textContent = val;
    });
    const archText = document.getElementById("arch-inspector-text");
    if (archText) {
      archText.textContent =
        copy[lang][`arch.detail.${selectedArchNode}`] || "";
    }
    const mechStateNote = document.getElementById("mech-state-note");
    if (mechStateNote) {
      mechStateNote.textContent = copy[lang][`mech.${selectedMechState}`] || "";
    }
    const mechLoopNote = document.getElementById("mech-loop-note");
    if (mechLoopNote) {
      mechLoopNote.textContent = copy[lang][`loop.d${selectedLoopStep}`] || "";
    }
    document.getElementById("direct-video").href =
      `./playground/?lang=${lang}&mode=video`;
    pause.textContent = copy[lang][window.arkMotionPaused ? "resume" : "pause"];
    frame?.contentWindow.postMessage(
      { type: "ark-language", lang },
      location.origin,
    );
  }

  // Lightly Interactive Architecture Diagram Controller
  const archRoot = document.getElementById("arch-interactive");
  if (archRoot) {
    const modeBtns = [...archRoot.querySelectorAll("[data-arch-mode]")];
    const panels = [...archRoot.querySelectorAll("[data-arch-panel]")];
    const nodes = [...archRoot.querySelectorAll("[data-arch-node]")];
    const pipes = [...archRoot.querySelectorAll("[data-flow]")];
    const pipeMap = {
      mirror: ["obs", "act", "traj"],
      aloha: ["obs", "act", "traj"],
      apex: ["obs", "act", "traj"],
      huaqin: ["obs", "act", "traj"],
      rollout: ["obs", "act"],
      replay: ["traj"],
      learner: ["act", "traj"],
    };

    function activateArchNode(id) {
      selectedArchNode = id;
      nodes.forEach((btn) => {
        const active = btn.dataset.archNode === id;
        btn.classList.toggle("is-selected", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      const hot = new Set(pipeMap[id] || ["obs", "act"]);
      pipes.forEach((p) =>
        p.classList.toggle("is-hot", hot.has(p.dataset.flow)),
      );
      sync();
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.archMode;
        modeBtns.forEach((b) => {
          const active = b.dataset.archMode === mode;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          const active = p.dataset.archPanel === mode;
          p.hidden = !active;
          p.classList.toggle("is-active", active);
        });
      });
    });

    nodes.forEach((btn) => {
      btn.addEventListener("click", () =>
        activateArchNode(btn.dataset.archNode),
      );
    });
    activateArchNode("mirror");
  }

  // Lightly Interactive Mechanism States & Loop Controller
  const mechStates = [...document.querySelectorAll("[data-mech-state]")];
  mechStates.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMechState = btn.dataset.mechState;
      mechStates.forEach((b) => {
        const active = b.dataset.mechState === selectedMechState;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      sync();
    });
  });

  const loopBtns = [...document.querySelectorAll("[data-loop-step]")];
  loopBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedLoopStep = btn.dataset.loopStep;
      loopBtns.forEach((b) => {
        const active = b.dataset.loopStep === selectedLoopStep;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      sync();
    });
  });

  pause.addEventListener("click", () => {
    window.arkMotionPaused = !window.arkMotionPaused;
    document.documentElement.classList.toggle(
      "motion-paused",
      window.arkMotionPaused,
    );
    document
      .querySelectorAll(".wall-video")
      .forEach((v) =>
        window.arkMotionPaused || !window.arkCanPlayHeroVideo?.(v)
          ? v.pause()
          : v.play().catch(() => {}),
      );
    sync();
  });

  launch.addEventListener("click", () => {
    frame = document.createElement("iframe");
    frame.title = copy[language()].scene;
    frame.src = `./playground/?embed=1&lang=${language()}`;
    frame.allow = "autoplay; fullscreen";
    frame.addEventListener("load", sync);
    host.append(frame);
    preview.hidden = true;
    live.hidden = false;
    document.getElementById("close-explorer").focus({ preventScroll: true });
    frame.scrollIntoView({ block: "center", behavior: "instant" });
  });

  document.getElementById("close-explorer").addEventListener("click", () => {
    frame?.remove();
    frame = null;
    live.hidden = true;
    preview.hidden = false;
    launch.focus();
  });

  new IntersectionObserver(
    (entries) => {
      frame?.contentWindow.postMessage(
        { type: "ark-visibility", visible: entries[0].isIntersecting },
        location.origin,
      );
    },
    { threshold: 0.05 },
  ).observe(live);

  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      document.querySelectorAll(".wall-video").forEach((v) => v.pause());
      deckVideo.pause();
    }
  });

  // =========================================================
  // Section 03 Results Deck: Inline Video Playback for 14 Tasks
  // =========================================================
  const TASK_VIDEOS = {
    "stack-bowls": {
      src: "./assets/media/videos/stack-bowls-3.mp4",
      poster: "./assets/media/tasks/video-stack-bowls-3.jpg",
    },
    drawer: {
      src: "./assets/media/videos/drawer.mp4",
      poster: "./assets/media/tasks/video-drawer.jpg",
    },
    shoes: {
      src: "./assets/media/videos/shoes.mp4",
      poster: "./assets/media/tasks/video-shoes.jpg",
    },
    tray: {
      src: "./assets/media/videos/tray.mp4",
      poster: "./assets/media/tasks/video-tray.jpg",
    },
    clothes: {
      src: "./assets/media/videos/fold-clothes.mp4",
      poster: "./assets/media/tasks/video-fold-clothes.jpg",
    },
    shoelaces: {
      src: "./assets/media/videos/shoelaces.mp4",
      poster: "./assets/media/tasks/video-shoelaces.jpg",
    },
    makeup: {
      src: "./assets/media/videos/makeup-bag.mp4",
      poster: "./assets/media/tasks/video-makeup-bag.jpg",
    },
    pens: {
      src: "./assets/media/videos/pen-handover.mp4",
      poster: "./assets/media/tasks/video-pen-handover.jpg",
    },
    trash: {
      src: "./assets/media/videos/sweep-trash.mp4",
      poster: "./assets/media/tasks/video-sweep-trash.jpg",
    },
    glasses: {
      src: "./assets/media/videos/glasses.mp4",
      poster: "./assets/media/tasks/video-glasses.jpg",
    },
    sandwich: {
      src: "./assets/media/videos/make-sandwich.mp4",
      poster: "./assets/media/tasks/video-make-sandwich.jpg",
    },
    backpack: {
      src: "./assets/media/videos/pack-backpack.mp4",
      poster: "./assets/media/tasks/video-pack-backpack.jpg",
    },
    toolbox: {
      src: "./assets/media/videos/pack-toolbox.mp4",
      poster: "./assets/media/tasks/video-pack-toolbox.jpg",
    },
    "bag-objects": {
      src: "./assets/media/videos/bag-objects.mp4",
      poster: "./assets/media/tasks/video-bag-objects.jpg",
    },
  };

  const taskShowcase = document.getElementById("task-showcase");
  const taskDeck = document.getElementById("task-deck");
  const isDeckGrid = () =>
    Boolean(taskShowcase?.classList.contains("is-grid-mode"));
  const deckVideo = document.createElement("video");
  deckVideo.className = "deck-inline-video";
  deckVideo.muted = true;
  deckVideo.loop = true;
  deckVideo.playsInline = true;
  deckVideo.preload = "metadata";
  deckVideo.addEventListener("playing", () =>
    deckVideo.classList.add("is-ready"),
  );
  deckVideo.addEventListener("loadeddata", () =>
    deckVideo.classList.add("is-ready"),
  );
  let deckInView = false;
  let activeVideoCard = null;

  function updateDeckBadges() {
    const zh = language() === "zh";
    document.querySelectorAll(".task-video-badge").forEach((b) => {
      const playing = b
        .closest(".task-card")
        ?.classList.contains("is-playing-video");
      b.textContent = playing
        ? zh
          ? "● 播放中"
          : "● Playing"
        : zh
          ? "▶ 实机视频"
          : "▶ Video";
    });
  }

  function mountDeckVideo(card) {
    if (activeVideoCard && activeVideoCard !== card) {
      activeVideoCard.classList.remove("is-playing-video");
    }
    const slug = card?.dataset.task;
    const meta = slug ? TASK_VIDEOS[slug] : null;
    if (!card || !meta || !deckInView || window.arkMotionPaused) {
      deckVideo.pause();
      deckVideo.remove();
      if (activeVideoCard) activeVideoCard.classList.remove("is-playing-video");
      activeVideoCard = null;
      updateDeckBadges();
      return;
    }
    if (activeVideoCard === card && deckVideo.parentElement) {
      if (deckVideo.paused) deckVideo.play().catch(() => {});
      updateDeckBadges();
      return;
    }
    activeVideoCard = card;
    card.classList.add("is-playing-video");
    const mediaBox = card.querySelector(".task-media");
    if (deckVideo.getAttribute("data-slug") !== slug) {
      deckVideo.pause();
      deckVideo.classList.remove("is-ready");
      deckVideo.setAttribute("data-slug", slug);
      deckVideo.poster = meta.poster;
      deckVideo.src = meta.src;
    }
    mediaBox.appendChild(deckVideo);
    deckVideo.play().catch(() => {});
    updateDeckBadges();
  }

  if (taskDeck) {
    const cards = [...taskDeck.querySelectorAll(".task-card")];
    cards.forEach((card) => {
      const meta = TASK_VIDEOS[card.dataset.task];
      if (!meta) return;
      const img = card.querySelector(".task-media img");
      if (img) img.src = meta.poster;
      const badge = document.createElement("span");
      badge.className = "task-video-badge";
      badge.setAttribute("aria-hidden", "true");
      card.querySelector(".task-media")?.appendChild(badge);
      card.addEventListener("click", () => {
        if (isDeckGrid()) {
          mountDeckVideo(activeVideoCard === card ? null : card);
        }
      });
    });

    const refreshCenterVideo = () => {
      if (isDeckGrid()) return;
      const center = taskDeck.querySelector(".task-card.is-center");
      mountDeckVideo(center);
    };

    new MutationObserver(refreshCenterVideo).observe(taskDeck, {
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
    if (taskShowcase) {
      new MutationObserver(() => {
        if (isDeckGrid()) mountDeckVideo(null);
        else refreshCenterVideo();
      }).observe(taskShowcase, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    new IntersectionObserver(
      (entries) => {
        deckInView = Boolean(entries[0]?.isIntersecting);
        if (!deckInView) mountDeckVideo(null);
        else refreshCenterVideo();
      },
      { threshold: 0.12 },
    ).observe(taskDeck);

    new MutationObserver(updateDeckBadges).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    updateDeckBadges();
  }

  document.documentElement.classList.toggle(
    "motion-paused",
    window.arkMotionPaused,
  );
  sync();
})();
