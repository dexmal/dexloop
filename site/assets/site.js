"use strict";
const en = {
  skip: "Skip to content",
  "brand.aria": "DexLoop home",
  "menu.aria": "Toggle navigation",
  "nav.experiments": "Experiments",
  "nav.results": "Single-Robot Single-Task",
  "nav.generalization": "Cross-Robot Transfer",
  "nav.continual": "Continual Learning",
  "nav.scaling": "Multi-Robot Single-Task",
  "nav.system": "System Benchmarks",
  "nav.explore": "Explore",
  "roadmap.aria": "Evaluation chapters",
  "rail.title": "Chapters",
  "chapter.single": "Single-Robot Single-Task",
  "chapter.transfer": "Cross-Robot Transfer",
  "chapter.continual": "Continual Learning",
  "chapter.scaling": "Multi-Robot Single-Task",
  "chapter.system": "System Benchmarks",
  "chapter.workflow": "Workflow Ablation",
  "nav.workflow": "Workflow Ablation",
  "hero.report": "Technical Report (PDF)",
  "hero.time": "Multi-robot scaling",
  "hero.timeNote": "1 → 16 robots · book retrieval",
  "hero.success": "Real-world success",
  "hero.successNote": "16 real-world tasks · 20 trials each",
  "hero.pause": "Pause motion",
  "hero.resume": "Play motion",
  "results.title": "93.1% Mean Success Across 16 Real-World Tasks",
  "results.desc":
    "Across 16 real-world tasks, mean success is 93.1%. Each task uses a separately post-trained policy on one Dexmal Mirror robot and 20 autonomous evaluation trials: 95.0% on 10 Table30 V2 benchmarks and 90.0% on 6 additional long-horizon tasks.",
  "results.intro": "Dexmal Mirror (One Policy per Task)",
  "results.videoAria": "Task demo video",
  "results.success": "successes",
  "results.hours": "training time",
  "results.colScore": "score",
  "results.chartTitle": "Autonomous Success",
  "results.chartUnit": "20 trials per task",
  "results.filterLabel": "Task group",
  "results.all": "All 16 · 93.1%",
  "results.table30": "Table30 V2 · 10 tasks · 95.0%",
  "results.additional": "Other 6 tasks · 90.0%",
  "results.sort": "Sort by failures",
  "results.still": "Scene image",
  "results.mediaError": "Video unavailable · click task to retry",
  "media.retry": "Video unavailable. Retry",
  "wf.title": "Workflow Comparison Under a 4-Hour Budget",
  "wf.desc":
    "Overlapping online human-in-the-loop collection with cloud updates gives Full DexLoop higher success than Offline SFT and Iterative SFT + HG-DAgger in 4 hours, versus 15.5–33.0 hours of total turnaround for the comparison workflows.",
  "wf.viewLabel": "View comparison",
  "wf.chart": "Charts",
  "wf.table": "Data table",
  "wf.legendLabel": "Workflow colors",
  "wf.offlineShort": "Offline SFT",
  "wf.iter": "Iterative SFT + HG-DAgger",
  "wf.timeChart": "Total time ↓",
  "wf.successChart": "Success rate ↑",
  "wf.tableCaption": "Workflow comparison across tasks",
  "wf.task": "Task",
  "wf.workflow": "Workflow",
  "wf.collection": "Collection · h",
  "wf.turnaround": "Total time · h",
  "wf.trials": "Autonomous success",
  "gen.title": "Cross-Robot Transfer",
  "gen.desc":
    "A shared four-task DM0.5 policy trained across four Dexmal Mirror robots reaches 81.25% mean zero-shot success on a held-out robot of the same model. In a separate bagging experiment, a held-out same-model robot succeeds in 8/10 trials.",
  "cont.title": "Continual Learning",
  "cont.desc":
    "Starting from a separate four-task offline baseline, DexLoop expands to eight tasks using 30% replay samples from the original tasks and 70% from the new tasks, sampled uniformly within each group. Mean completion reaches 85.0% on the original four and 77.5% on the new four.",
  "gen.sameTitle": "Same-Model Robots",
  "gen.dm05Label": "DM0.5 (4 Tasks)",
  "gen.bagTitle": "Bagging Only",
  "gen.expandTitle": "4 to 8 Tasks",
  "gen.origLabel": "Original 4 Tasks",
  "gen.addedLabel": "4 Added Tasks",
  "gen.origSub": "Original 4 Tasks (Before vs. After)",
  "gen.addedSub": "Added 4 Tasks",
  "gen.casesLabel": "Unseen-Object Qualitative Cases",
  "gen.train": "Training",
  "gen.held": "Held-out",
  "gen.towel": "Fold Towel",
  "gen.towelAria": "Fold Towel video",
  "gen.mean": "Mean",
  "gen.figAlt": "Scenes for four original and four added tasks",
  "gen.before": "Before",
  "gen.after": "After",
  "gen.spoon": "Spoon in Drawer",
  "gen.spoonAria": "Spoon in Drawer video",
  "gen.knotAria": "Tie a Knot video",
  "gen.backpackAria": "Pack Backpack and Zip video",
  "gen.addedChartAria":
    "Added task success: Spoon in Drawer 90%, Tie a Knot 90%, Pack Backpack and Zip 70%, Pack Eggs and Close Carton 60%",
  "gen.eggs": "Pack Eggs and Close Carton",
  "gen.eggsAria": "Pack Eggs and Close Carton video",
  "gen.brushAria": "Brush grasp recovery video",
  "gen.brush": "Brush grasp recovery",
  "gen.hatAria": "Hat repositioning video",
  "gen.hat": "Hat requires repositioning",
  "gen.bottleAria": "Bottle grasp failure video",
  "gen.bottle": "Bottle grasp failure",
  "scale.title": "Performance Scaling with Robots",
  "scale.desc":
    "On Retrieve and Open a Book, increasing concurrent physical robots from 1 to 16 accelerates learning and lifts autonomous success from 5/10 to 9/10 (mean score 75 to 92) while cloud training continues.",
  "scale.robot": "Retrieve and Open a Book",
  "scale.videoAria": "Retrieve and Open a Book task demonstration",
  "scale.demoCaption": "Task demonstration · one recorded example",
  "scale.robot1": "1 robot",
  "scale.robot2": "4 robots",
  "scale.robot3": "8 robots",
  "scale.robot4": "16 robots",
  "scale.figAlt": "Learning trends for one to sixteen physical robots",
  "scale.dashboardNote":
    "Physical robots · 10 evaluation trials per configuration",
  "scale.fleet": "Concurrent robots",
  "scale.active": "robots active",
  "scale.outcome": "Autonomous success",
  "scale.barFoot": "robots per run",
  "scale.successTitle": "(a) Success rate (%)",
  "scale.scoreTitle": "(b) Mean score (0–100)",
  "scale.xAxis": "Training steps · log scale",
  "scale.view": "View",
  "scale.replay": "Replay ↺",
  "sys.title": "Cloud and System Benchmarks",
  "sys.desc":
    "On 16× H200 GPUs, separate rollout and learner pools expose the throughput–latency tradeoff. Per-robot gateway isolation keeps training running during gateway restarts; SDK dispatch latency is 13.06–13.69 ms.",
  "scale.faultTitle": "System Resilience and Speed",
  "scale.fault": "Training steps under 4-Gateway restarts",
  "scale.dispatch": "SDK dispatch latency",
  "scale.suffix": "RTX 4090 action-expert speedup",
  "ev.la": "DexLoop learning loop",
  "ev.tt": "GPU Partition Tradeoff (16× H200)",
  "ev.ta": "GPU resource allocation comparison",
  "ev.tthrough": "Training Throughput (samples/s)",
  "ev.tlat": "Client E2E Median (ms)",
  "ev.samples": "samples / s",
  "ev.ms": "ms median client E2E",
  "ev.point": "Throughput +36%, Latency 7.9×",
  "explore.title": "Interactive 3D Workbench",
  "explore.desc":
    "Pick a task cube on the Dexmal Mirror table to watch the dual-arm robot place it and play its real-world rollout.",
  "explore.launch": "Open 3D Workbench",
  "explore.videos": "Interactive 3D Workbench",
  "explore.scene": "3D Workbench",
  "explore.close": "Close",
  "footer.top": "Back to top ↑",
};
const zh = {
  skip: "跳到正文",
  "brand.aria": "DexLoop 首页",
  "menu.aria": "展开导航",
  "nav.experiments": "实验",
  "nav.results": "单机器人单任务",
  "nav.generalization": "跨机器人迁移",
  "nav.continual": "持续学习",
  "nav.scaling": "多机器人单任务",
  "nav.system": "系统性能基准",
  "nav.explore": "探索",
  "roadmap.aria": "实验章节导航",
  "rail.title": "章节导航",
  "chapter.single": "单机单任务",
  "chapter.transfer": "跨机零样本迁移",
  "chapter.continual": "多任务增量扩展",
  "chapter.scaling": "多机单任务",
  "chapter.system": "云边系统基准",
  "chapter.workflow": "工作流消融",
  "nav.workflow": "工作流消融实验",
  "hero.report": "阅读技术报告 · PDF",
  "hero.time": "多机规模扩展",
  "hero.timeNote": "1 → 16 台机器人 · 取书任务",
  "hero.success": "真机任务成功率",
  "hero.successNote": "16 项真机任务 · 每项 20 次评测",
  "hero.pause": "暂停背景动画",
  "hero.resume": "播放背景动画",
  "results.title": "16 项真机任务，平均成功率 93.1%",
  "results.desc":
    "16 项真机任务平均成功率为 93.1%。每项任务在单台 Dexmal Mirror 上单独后训练，并进行 20 次自主评测：10 项 Table30 V2 基准达 95.0%，6 项长程任务达 90.0%。",
  "results.intro": "Dexmal Mirror · 单任务策略",
  "results.videoAria": "任务演示视频",
  "results.success": "成功",
  "results.hours": "训练时长",
  "results.colScore": "评分",
  "results.chartTitle": "自主成功率",
  "results.chartUnit": "每项任务 20 次",
  "results.filterLabel": "任务组",
  "results.all": "全部 16 项 · 93.1%",
  "results.table30": "Table30 V2 · 10 项 · 95.0%",
  "results.additional": "其他 6 项 · 90.0%",
  "results.sort": "按失败次数排序",
  "results.still": "场景图片",
  "results.mediaError": "视频暂时无法播放 · 点击任务重试",
  "media.retry": "视频无法播放，重试",
  "wf.title": "流程对照 · DexLoop 4 小时预算",
  "wf.desc":
    "在线人机协同采集与云端更新重叠执行，使 Full DexLoop 在 4 小时内达到高于离线 SFT 与迭代 HG-DAgger 的成功率；对照流程总周转为 15.5–33.0 小时。",
  "wf.viewLabel": "切换对照视图",
  "wf.chart": "图表",
  "wf.table": "数据表",
  "wf.legendLabel": "流程颜色图例",
  "wf.offlineShort": "离线 SFT",
  "wf.iter": "迭代 SFT + HG-DAgger",
  "wf.timeChart": "总耗时 ↓",
  "wf.successChart": "自主成功率 ↑",
  "wf.tableCaption": "三项任务流程对照数据",
  "wf.task": "任务",
  "wf.workflow": "流程",
  "wf.collection": "采集 · 小时",
  "wf.turnaround": "总时间 · 小时",
  "wf.trials": "自主成功率",
  "gen.title": "跨机零样本迁移",
  "gen.desc":
    "四台 Dexmal Mirror 联合训练的四任务共享 DM0.5 策略，在未见过的同型号真机上零样本迁移达到 81.25% 平均成功率。另一个独立的装袋实验中，未参与训练的同型号机器人成功完成 8/10 次评测。",
  "cont.title": "多任务增量持续学习",
  "cont.desc":
    "DexLoop 从单独训练的四任务离线基线出发，扩展至八项任务；回放样本中原有任务占 30%，新增任务占 70%，各组内部均匀采样。扩展后，原四项平均完成率为 85.0%，新增四项为 77.5%。",
  "gen.sameTitle": "同型号机器人",
  "gen.dm05Label": "DM0.5 · 4 项任务",
  "gen.bagTitle": "单项装袋",
  "gen.expandTitle": "4 → 8 项任务",
  "gen.origLabel": "原 4 项任务",
  "gen.addedLabel": "新增 4 项任务",
  "gen.origSub": "原 4 项 · 扩展前 → 扩展后",
  "gen.addedSub": "新增 4 项 · 扩展后",
  "gen.casesLabel": "未见物体定性案例",
  "gen.train": "训练机",
  "gen.held": "留出机",
  "gen.towel": "叠毛巾",
  "gen.towelAria": "叠毛巾视频",
  "gen.mean": "平均",
  "gen.figAlt": "四项原任务及四项新增任务的场景",
  "gen.before": "扩展前",
  "gen.after": "扩展后",
  "gen.spoon": "勺子入抽屉",
  "gen.spoonAria": "勺子入抽屉视频",
  "gen.knotAria": "打结视频",
  "gen.backpackAria": "装背包并拉链视频",
  "gen.addedChartAria":
    "新增任务完成率：勺子入抽屉 90%，打结 90%，装背包并拉链 70%，装鸡蛋关盒 60%",
  "gen.eggs": "装鸡蛋关盒",
  "gen.eggsAria": "装鸡蛋关盒视频",
  "gen.brushAria": "刷子重抓视频",
  "gen.brush": "刷子重试恢复抓取",
  "gen.hatAria": "帽子调整视频",
  "gen.hat": "帽子需人工调整位姿",
  "gen.bottleAria": "瓶子抓取失败视频",
  "gen.bottle": "瓶子抓取失败",
  "scale.title": "多机规模扩展性能",
  "scale.desc":
    "在取书并翻开任务上将并发真机数从 1 台扩展至 16 台，云端训练无阻塞加速收敛，自主成功率由 5/10 提升至 9/10（平均分 75 → 92）。",
  "scale.robot": "取书并打开",
  "scale.videoAria": "取书并打开任务演示视频",
  "scale.demoCaption": "任务演示 · 单次实拍示例",
  "scale.robot1": "1 台机器人",
  "scale.robot2": "4 台机器人",
  "scale.robot3": "8 台机器人",
  "scale.robot4": "16 台机器人",
  "scale.figAlt": "一至十六台真机的学习趋势",
  "scale.dashboardNote": "真机并发 · 每组 10 次评测",
  "scale.fleet": "并发机器人",
  "scale.active": "台机器人运行中",
  "scale.outcome": "自主成功次数",
  "scale.barFoot": "每组机器人数量",
  "scale.successTitle": "(a) 成功率 (%)",
  "scale.scoreTitle": "(b) 平均分 (0–100)",
  "scale.xAxis": "训练步数 · 对数刻度",
  "scale.view": "查看",
  "scale.replay": "重播 ↺",
  "sys.title": "云端算力与系统基准",
  "sys.desc":
    "解耦推理与训练 GPU 池支持 16× H200 吞吐与延迟按需权衡；逐机网关隔离保障多网关重启期间训练不中断，SDK 调度延迟仅 13.06–13.69 ms。",
  "scale.faultTitle": "系统韧性与速度",
  "scale.fault": "4 网关重启期间持续完成训练步",
  "scale.dispatch": "SDK 调度延迟",
  "scale.suffix": "RTX 4090 动作专家加速",
  "ev.la": "DexLoop 学习闭环",
  "ev.tt": "云端 GPU 配比权衡（16× H200）",
  "ev.ta": "GPU 资源配置对比",
  "ev.tthrough": "训练吞吐量 · 样本/秒",
  "ev.tlat": "客户端端到端中位延迟 · 毫秒",
  "ev.samples": "样本/秒",
  "ev.ms": "毫秒 · 客户端端到端中位延迟",
  "ev.point": "吞吐 +36% · 延迟 7.9×",
  "explore.title": "交互式 3D 工作台",
  "explore.desc":
    "点击 Dexmal Mirror 桌面任务方块，观看双臂抓取并回放对应实机视频。",
  "explore.launch": "打开 3D 工作台",
  "explore.videos": "交互式 3D 工作台",
  "explore.scene": "3D 工作台",
  "explore.close": "关闭",
  "footer.top": "回到顶部 ↑",
};
const taskEn = [
  "Stack Bowls",
  "Place Objects into Desk Drawer",
  "Put the Shoes Back",
  "Hold the Tray with Both Hands",
  "Tie a Knot",
  "Fold the Clothes",
  "Untie the Shoelaces",
  "Tidy Up the Makeup Table",
  "Put in Pen Container",
  "Sweep the Trash",
  "Store Glasses",
  "Pack Cardboard Box",
  "Make Sandwich",
  "Pack Backpack and Zip",
  "Organize Toolbox",
  "Bag Tabletop Objects",
];
const taskZh = [
  "叠碗",
  "把物品放入抽屉",
  "鞋子归位",
  "双手托盘",
  "打结",
  "叠衣服",
  "解鞋带",
  "整理化妆台",
  "笔入笔筒",
  "清扫垃圾",
  "收纳眼镜",
  "装纸箱",
  "制作三明治",
  "装背包并拉链",
  "整理工具箱",
  "物品装袋",
];
taskEn.forEach((x, i) => (en["task." + i] = x));
taskZh.forEach((x, i) => (zh["task." + i] = x));
for (let i = 0; i < 16; i++) {
  en[`bar.${i}`] = en[`task.${i}`];
  zh[`bar.${i}`] = zh[`task.${i}`];
}
Object.assign(en, {
  "bar.1": "Fill Desk Drawer",
  "bar.2": "Put Shoes Back",
  "bar.3": "Hold Tray with Both Hands",
  "bar.6": "Untie Shoelaces",
  "bar.7": "Tidy Makeup Table",
  "bar.8": "Put Pens in Container",
  "bar.9": "Sweep Trash",
  "bar.11": "Pack Cardboard Box",
  "bar.13": "Pack Backpack and Zip",
  "bar.15": "Bag Tabletop Objects",
});
const translations = { en, zh };
const CHINESE_ENABLED = false;
let currentLanguage = "en";
function setLanguage(lang, updateUrl = true) {
  currentLanguage = CHINESE_ENABLED && translations[lang] ? lang : "en";
  document.documentElement.lang = currentLanguage;
  const dict = translations[currentLanguage];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    let v = dict[el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    let v = dict[el.dataset.i18nAria];
    if (v !== undefined) el.setAttribute("aria-label", v);
  });
  document.querySelectorAll(".wf-bar-group[role=img]").forEach((group) => {
    const metric =
      group.dataset.wfMetric === "time"
        ? dict["wf.timeChart"]
        : dict["wf.successChart"];
    const names = [dict["wf.offlineShort"], dict["wf.iter"], "Full DexLoop"];
    const values = [...group.querySelectorAll(".wf-value")].map(
      (item, index) => `${names[index]} ${item.textContent.trim()}`,
    );
    group.setAttribute("aria-label", `${metric}: ${values.join("; ")}`);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    let v = dict[el.dataset.i18nAlt];
    if (v !== undefined) el.alt = v;
  });
  document
    .querySelectorAll("[data-lang]")
    .forEach((btn) =>
      btn.setAttribute(
        "aria-pressed",
        String(btn.dataset.lang === currentLanguage),
      ),
    );
  document.title = "DexLoop";
  const directVideoLink = document.getElementById("direct-video");
  if (directVideoLink)
    directVideoLink.href = `./playground/?lang=${currentLanguage}&mode=video`;
  try {
    localStorage.setItem("ark-site-language", currentLanguage);
  } catch {}
  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set("lang", currentLanguage);
    history.replaceState(null, "", url);
  }
  if (window.featureReady) updateFeaturedLabels();
  if (window.updateHeroMotionLabel) window.updateHeroMotionLabel();
}
const urlLang = new URL(location.href).searchParams.get("lang");
let saved = "en";
try {
  saved = localStorage.getItem("ark-site-language") || "en";
} catch {}
setLanguage(urlLang || saved, false);
const heroWallVideo = document.getElementById("hero-wall-video");
const heroMotionToggle = document.getElementById("hero-motion-toggle");
if (heroWallVideo && heroMotionToggle) {
  const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
  let inView = true;
  let userPaused = false;
  let userOptedIn = false;
  let ready = false;
  let failed = false;
  let idleReady = false;
  const constrained = () => {
    const connection = navigator.connection;
    return (
      motionQuery.matches ||
      connection?.saveData ||
      ["slow-2g", "2g", "3g"].includes(connection?.effectiveType) ||
      (connection?.downlink > 0 && connection.downlink < 1.5)
    );
  };
  const updateLabel = () => {
    const key = heroWallVideo.paused ? "hero.resume" : "hero.pause";
    const label = translations[currentLanguage][key];
    heroMotionToggle.textContent = label;
    heroMotionToggle.setAttribute("aria-label", label);
  };
  window.updateHeroMotionLabel = updateLabel;
  const syncMotion = async () => {
    if (
      document.hidden ||
      !inView ||
      userPaused ||
      failed ||
      (!idleReady && !userOptedIn) ||
      (constrained() && !userOptedIn)
    ) {
      heroWallVideo.pause();
      updateLabel();
      return;
    }
    if (!ready) {
      const source = heroWallVideo.querySelector("source[data-src]");
      source.src = source.dataset.src;
      heroWallVideo.load();
      ready = true;
    }
    try {
      await heroWallVideo.play();
      if (document.hidden || !inView || userPaused) heroWallVideo.pause();
    } catch {
      failed = true;
      heroWallVideo.pause();
    }
    updateLabel();
  };
  heroMotionToggle.addEventListener("click", () => {
    if (!heroWallVideo.paused) userPaused = true;
    else {
      userPaused = false;
      userOptedIn = true;
      failed = false;
    }
    syncMotion();
  });
  document.addEventListener("visibilitychange", syncMotion);
  if (motionQuery.addEventListener)
    motionQuery.addEventListener("change", syncMotion);
  else motionQuery.addListener?.(syncMotion);
  navigator.connection?.addEventListener?.("change", syncMotion);
  updateLabel();
  const begin = () => {
    const enable = () => {
      idleReady = true;
      syncMotion();
    };
    if ("requestIdleCallback" in window)
      requestIdleCallback(enable, { timeout: 2500 });
    else setTimeout(enable, 800);
  };
  if (document.readyState === "complete") begin();
  else window.addEventListener("load", begin, { once: true });
  if (typeof IntersectionObserver === "function") {
    const wallObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncMotion();
      },
      { threshold: 0.05 },
    );
    wallObserver.observe(heroWallVideo.closest(".hero"));
  } else {
    const hero = heroWallVideo.closest(".hero");
    const refreshVisibility = () => {
      const bounds = hero.getBoundingClientRect();
      inView = bounds.bottom > 0 && bounds.top < window.innerHeight;
      syncMotion();
    };
    window.addEventListener("scroll", refreshVisibility, { passive: true });
    window.addEventListener("resize", refreshVisibility, { passive: true });
    refreshVisibility();
  }
  window.syncHeroMotion = syncMotion;
}
document
  .querySelectorAll("[data-lang]")
  .forEach((btn) =>
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang)),
  );
const nav = document.getElementById("header-nav");
const menu = document.querySelector(".menu-toggle");
const navGroups = [...(nav?.querySelectorAll(".nav-group") || [])];
const closeNav = () => {
  nav?.classList.remove("is-open");
  menu?.setAttribute("aria-expanded", "false");
  navGroups.forEach((group) => (group.open = false));
};
menu?.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
  if (!open) navGroups.forEach((group) => (group.open = false));
});
navGroups.forEach((group) =>
  group.addEventListener("toggle", () => {
    if (group.open)
      navGroups.forEach((other) => {
        if (other !== group) other.open = false;
      });
  }),
);
nav
  ?.querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", closeNav));
document.addEventListener("pointerdown", (event) => {
  if (!nav?.contains(event.target) && !menu?.contains(event.target)) closeNav();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const openGroup = navGroups.find((group) => group.open);
  if (openGroup) {
    openGroup.open = false;
    openGroup.querySelector("summary")?.focus();
    event.stopPropagation();
  } else if (nav?.classList.contains("is-open")) {
    closeNav();
    menu?.focus();
    event.stopPropagation();
  }
});

const header = document.querySelector(".site-header");
const syncHeader = () => {
  header?.classList.toggle("is-scrolled", scrollY > 24);
};
syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

const progress = document.getElementById("reading-progress-bar");
addEventListener(
  "scroll",
  () => {
    let max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  },
  { passive: true },
);
const taskVideo = [
  "stack-bowls-3",
  "drawer",
  "shoes",
  "tray",
  "knot",
  "fold-clothes",
  "shoelaces",
  "makeup-bag",
  "pen-handover",
  "sweep-trash",
  "glasses",
  "cardboard-box",
  "make-sandwich",
  "pack-backpack",
  "pack-toolbox",
  "bag-objects",
];
const taskPoster = [
  "stack-bowls-3",
  "drawer",
  "shoes",
  "tray",
  "knot",
  "fold-clothes",
  "shoelaces",
  "makeup-bag",
  "pen-handover",
  "sweep-trash",
  "glasses",
  "cardboard-box",
  "make-sandwich",
  "pack-backpack",
  "pack-toolbox",
  "bag-objects",
];
const taskSuccess = [
  20, 20, 20, 20, 20, 18, 18, 18, 18, 18, 19, 19, 18, 18, 18, 16,
];
const taskHours = [
  "4.3",
  "6.5",
  "7.3",
  "3.4",
  "5.2",
  "10.3",
  "9.9",
  "5.6",
  "4.7",
  "1.5",
  "15.9",
  "23.7",
  "9.9",
  "12.1",
  "15.1",
  "17.2",
];
const taskScore = [
  100, 100, 100, 100, 100, 92, 95, 98, 98, 95, 96, 98, 96, 90, 95, 90,
];
const defaultTask = 3;
const taskDisplayOrder = [3, 0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
const promoteDeferredMedia = (element) => {
  if (element.dataset.poster) {
    element.poster = element.dataset.poster;
    delete element.dataset.poster;
  }
  if (element.dataset.src) {
    element.src = element.dataset.src;
    delete element.dataset.src;
  }
};
const deferredMediaObserver =
  typeof IntersectionObserver === "function"
    ? new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            promoteDeferredMedia(entry.target);
            deferredMediaObserver.unobserve(entry.target);
          }
        },
        { rootMargin: "100% 0px" },
      )
    : null;
const watchDeferredMedia = (element) => {
  if (!element) return;
  if (!deferredMediaObserver) return promoteDeferredMedia(element);
  const bounds = element.getBoundingClientRect();
  if (bounds.bottom >= -innerHeight && bounds.top <= innerHeight * 2) {
    promoteDeferredMedia(element);
    deferredMediaObserver.unobserve(element);
  } else deferredMediaObserver.observe(element);
};
document
  .querySelectorAll(
    'video[data-poster], [data-figure-slide="1"] img[data-src], [data-figure-slide="2"] img[data-src]',
  )
  .forEach(watchDeferredMedia);
document.addEventListener(
  "pointerdown",
  (event) => {
    const video = event.target.closest?.("video[data-poster]");
    if (video) promoteDeferredMedia(video);
  },
  true,
);
let selectedTask = defaultTask;
const featuredVideo = document.getElementById("featured-video");
const featuredStill = document.getElementById("featured-still");
const featuredState = document.getElementById("featured-media-state");
const manualVideoErrors = new WeakMap();
const bars = document.getElementById("results-bars");
function updateFeaturedLabels() {
  const dict = translations[currentLanguage];
  document.getElementById("featured-title").textContent =
    dict["task." + selectedTask];
  document.getElementById("featured-success").textContent =
    taskSuccess[selectedTask] + "/20";
  document.getElementById("featured-hours").textContent =
    taskHours[selectedTask] + " h";
  document.getElementById("featured-score").textContent =
    taskScore[selectedTask] + "/100";
  if (!featuredState.hidden)
    featuredState.textContent = taskVideo[selectedTask]
      ? dict["results.mediaError"]
      : dict["results.still"];
}
function renderFeatured(play = false) {
  if (!featuredVideo || !bars) return;
  const src = taskVideo[selectedTask];
  const source = featuredVideo.querySelector("source");
  featuredVideo.pause();
  source.removeAttribute("src");
  if (src) source.src = `./assets/media/videos/${src}.mp4`;
  featuredVideo.removeAttribute("src");
  clearManualVideoError(featuredVideo);
  if (window.featureReady) featuredVideo.load();
  featuredVideo.removeAttribute("poster");
  if (src)
    featuredVideo.dataset.poster = `./assets/media/tasks/video-${taskPoster[selectedTask]}.jpg`;
  else delete featuredVideo.dataset.poster;
  featuredVideo.hidden = !src;
  featuredStill.hidden = Boolean(src);
  if (src) featuredStill.removeAttribute("src");
  else featuredStill.src = "./assets/media/tasks/cardboard-box.webp";
  if (src) watchDeferredMedia(featuredVideo);
  featuredState.hidden = Boolean(src);
  updateFeaturedLabels();
  bars.querySelectorAll(".result-bar").forEach((bar) => {
    const active = Number(bar.dataset.selectTask) === selectedTask;
    bar.classList.toggle("is-selected", active);
    bar.setAttribute("aria-pressed", String(active));
  });
  if (src && play) {
    promoteDeferredMedia(featuredVideo);
    const taskAtPlay = selectedTask;
    featuredVideo.muted = true;
    featuredVideo.play().catch((error) => {
      if (selectedTask === taskAtPlay && error.name !== "AbortError")
        showManualVideoError(featuredVideo);
    });
  }
}
renderFeatured();
window.featureReady = true;
bars?.addEventListener("click", (event) => {
  const bar = event.target.closest(".result-bar");
  if (!bar) return;
  selectedTask = Number(bar.dataset.selectTask);
  renderFeatured(true);
});
const taskFilter = document.getElementById("task-filter");
taskFilter?.addEventListener("change", () => {
  bars.querySelectorAll(".result-bar").forEach((bar) => {
    bar.hidden =
      taskFilter.value !== "all" && bar.dataset.suite !== taskFilter.value;
  });
  if (bars.querySelector(".result-bar.is-selected[hidden]")) {
    selectedTask = Number(
      bars.querySelector(".result-bar:not([hidden])").dataset.selectTask,
    );
    renderFeatured();
  }
});
let sortByFailures = false;
document.getElementById("sort-tasks")?.addEventListener("click", (event) => {
  sortByFailures = !sortByFailures;
  [...bars.children]
    .sort((a, b) =>
      sortByFailures
        ? Number(b.dataset.fail) - Number(a.dataset.fail) ||
          taskDisplayOrder.indexOf(Number(a.dataset.selectTask)) -
            taskDisplayOrder.indexOf(Number(b.dataset.selectTask))
        : taskDisplayOrder.indexOf(Number(a.dataset.selectTask)) -
          taskDisplayOrder.indexOf(Number(b.dataset.selectTask)),
    )
    .forEach((bar) => bars.append(bar));
  event.currentTarget.setAttribute("aria-pressed", String(sortByFailures));
});
const launch = document.getElementById("launch-explorer"),
  close = document.getElementById("close-explorer"),
  live = document.getElementById("explore-live"),
  preview = document.getElementById("explore-preview");

launch?.addEventListener("click", () => {
  preview.hidden = true;
  live.hidden = false;
  const host = document.getElementById("explore-frame");
  if (!host.firstChild) {
    const frame = document.createElement("iframe");
    frame.title = "DexLoop interactive task explorer";
    frame.src = `./playground/?embed=1&lang=${currentLanguage}`;
    frame.loading = "lazy";
    host.append(frame);
  }
  live.scrollIntoView({ behavior: "smooth", block: "start" });
});
close?.addEventListener("click", () => {
  live.hidden = true;
  preview.hidden = false;
  document.getElementById("explore-frame").replaceChildren();
  launch.focus();
});
function clearManualVideoError(video) {
  const retry = manualVideoErrors.get(video);
  if (retry) retry.hidden = true;
}
function showManualVideoError(video) {
  if (video === featuredVideo && !taskVideo[selectedTask]) return;
  const retry = manualVideoErrors.get(video);
  if (retry) retry.hidden = false;
}
document
  .querySelectorAll(
    "#featured-video, .case-grid video, .gen-task-media video, .scaling-demo video",
  )
  .forEach((video) => {
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "manual-video-retry";
    retry.hidden = true;
    retry.dataset.i18n = "media.retry";
    retry.textContent = translations[currentLanguage]["media.retry"];
    video.insertAdjacentElement("afterend", retry);
    manualVideoErrors.set(video, retry);
    retry.addEventListener("click", () => {
      clearManualVideoError(video);
      video.load();
      video.play().catch(() => showManualVideoError(video));
    });
    video.addEventListener("error", () => showManualVideoError(video));
    video
      .querySelector("source")
      ?.addEventListener("error", () => showManualVideoError(video));
    video.addEventListener("playing", () => clearManualVideoError(video));
  });

const wfViewButtons = document.querySelectorAll("[data-wf-view]");
wfViewButtons.forEach((button) =>
  button.addEventListener("click", () => {
    const view = button.dataset.wfView;
    document.getElementById("wf-chart-view").hidden = view !== "chart";
    document.getElementById("wf-table-view").hidden = view !== "table";
    wfViewButtons.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
  }),
);

if (wfViewButtons.length === 2 && document.getElementById("wf-table-view")) {
  document.documentElement.classList.add("js");
}

// Floating bottom-left chapter pill: compact at rest, expands upward on hover/click.
const chapterRail = document.getElementById("chapter-rail");
const chapterRailToggle = document.getElementById("chapter-rail-toggle");
const railCurrentNum = document.getElementById("rail-current-num");
const railCurrentName = document.getElementById("rail-current-name");
const railLinks = [
  ...document.querySelectorAll(".rail-link[data-rail-target]"),
];
if (chapterRail && railLinks.length) {
  const railSections = railLinks
    .map((link) => document.getElementById(link.dataset.railTarget))
    .filter(Boolean);
  const openingSections = document.querySelector(".opening-sections");

  const setActiveRail = (id) => {
    chapterRail.dataset.activeChapter = id;
    railLinks.forEach((link, idx) => {
      const active = link.dataset.railTarget === id;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "location");
        if (railCurrentNum) {
          railCurrentNum.textContent = `${String(idx + 1).padStart(2, "0")}/${String(railLinks.length).padStart(2, "0")}`;
        }
        if (railCurrentName) {
          const textEl = link.querySelector(".rail-text");
          if (textEl) railCurrentName.textContent = textEl.textContent;
        }
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateRail = () => {
    const openingBottom = openingSections
      ? openingSections.getBoundingClientRect().bottom
      : 0;
    const exploreEl = document.getElementById("explore");
    const exploreTop = exploreEl
      ? exploreEl.getBoundingClientRect().top
      : Infinity;
    chapterRail.classList.toggle(
      "is-visible",
      openingBottom < window.innerHeight * 0.45 &&
        exploreTop > window.innerHeight * 0.8,
    );
    const pivot = window.innerHeight * 0.32;
    let current = railSections[0]?.id;
    for (const sec of railSections) {
      if (sec.getBoundingClientRect().top <= pivot) current = sec.id;
    }
    if (current) setActiveRail(current);
    const activeNav =
      exploreTop <= pivot ? "explore" : openingBottom < pivot ? current : null;
    nav?.querySelectorAll('a[href^="#"]').forEach((link) => {
      const active = link.getAttribute("href") === `#${activeNav}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    navGroups.forEach((group) =>
      group
        .querySelector("summary")
        ?.classList.toggle("is-active", !!group.querySelector("a.is-active")),
    );
  };

  window.addEventListener("scroll", updateRail, { passive: true });
  window.addEventListener("resize", updateRail, { passive: true });
  updateRail();

  chapterRailToggle?.addEventListener("click", () => {
    const open = chapterRail.classList.toggle("is-open");
    chapterRailToggle.setAttribute("aria-expanded", String(open));
  });
  railLinks.forEach((link) =>
    link.addEventListener("click", () => {
      chapterRail.classList.remove("is-open");
      chapterRailToggle?.setAttribute("aria-expanded", "false");
    }),
  );
  document.addEventListener("click", (event) => {
    if (!chapterRail.contains(event.target)) {
      chapterRail.classList.remove("is-open");
      chapterRailToggle?.setAttribute("aria-expanded", "false");
    }
  });
}

// Figure 6 in the current report: physical robot scaling on book retrieval.
const scalingDashboard = document.getElementById("scaling-dashboard");
if (scalingDashboard) {
  const steps = [6000, 14000, 30000, 50000];
  const counts = [1, 4, 8, 16];
  const series = [
    {
      count: 1,
      color: "#8599a5",
      dash: "6 5",
      marker: "square",
      success: [0, 20, 40, 50],
      score: [50, 60, 65, 75],
    },
    {
      count: 4,
      color: "#128f88",
      dash: "3 5",
      marker: "triangle",
      success: [20, 40, 50, 70],
      score: [56, 71, 76, 85],
    },
    {
      count: 8,
      color: "#c76b45",
      marker: "diamond",
      success: [30, 50, 70, 80],
      score: [66, 73, 84, 87],
    },
    {
      count: 16,
      color: "#2458a6",
      marker: "circle",
      success: [30, 70, 80, 90],
      score: [68, 80, 88, 92],
    },
  ];
  const ns = "http://www.w3.org/2000/svg";
  const svgNode = (name, attributes = {}, parent) => {
    const node = document.createElementNS(ns, name);
    for (const [key, value] of Object.entries(attributes))
      node.setAttribute(key, value);
    parent?.append(node);
    return node;
  };
  const x = (step) =>
    30 +
    ((Math.log(step) - Math.log(5000)) / (Math.log(50000) - Math.log(5000))) *
      234;
  const makeChart = (metric, min) => {
    const host = scalingDashboard.querySelector(
      `[data-scale-chart="${metric}"] .scaling-svg-host`,
    );
    const svg = svgNode(
      "svg",
      {
        viewBox: "0 0 310 202",
        role: "img",
        "data-metric": metric,
      },
      host,
    );
    const y = (value) => 169 - ((value - min) / (100 - min)) * 150;
    for (let value = min; value <= 100; value += 20) {
      const cy = y(value);
      svgNode(
        "line",
        {
          x1: 30,
          y1: cy,
          x2: 264,
          y2: cy,
          class: value === min ? "chart-axis" : "chart-grid",
        },
        svg,
      );
      const label = svgNode(
        "text",
        { x: 24, y: cy + 3, "text-anchor": "end", class: "chart-tick" },
        svg,
      );
      label.textContent = value;
    }
    for (const [step, label] of [
      [5000, "5K"],
      [10000, "10K"],
      [20000, "20K"],
      [40000, "40K"],
    ]) {
      const tick = svgNode(
        "text",
        { x: x(step), y: 190, "text-anchor": "middle", class: "chart-tick" },
        svg,
      );
      tick.textContent = label;
    }
    series.forEach((item) => {
      const group = svgNode(
        "g",
        {
          class: "chart-series",
          "data-scale-series": item.count,
          "data-values": item[metric].join(","),
          "data-steps": steps.join(","),
        },
        svg,
      );
      const points = steps.map((step, index) => [
        x(step),
        y(item[metric][index]),
      ]);
      svgNode(
        "polyline",
        {
          points: points.map(([px, py]) => `${px},${py}`).join(" "),
          fill: "none",
          stroke: item.color,
          "stroke-width": 2.6,
          "stroke-linejoin": "round",
          "stroke-linecap": "round",
          ...(item.dash ? { "stroke-dasharray": item.dash } : {}),
        },
        group,
      );
      points.forEach(([px, py]) => {
        const common = {
          fill: "#fff",
          stroke: item.color,
          "stroke-width": 2.2,
        };
        if (item.marker === "square")
          svgNode(
            "rect",
            { x: px - 4.5, y: py - 4.5, width: 9, height: 9, ...common },
            group,
          );
        if (item.marker === "triangle")
          svgNode(
            "polygon",
            {
              points: `${px},${py - 5.5} ${px - 5.3},${py + 4.3} ${px + 5.3},${py + 4.3}`,
              ...common,
            },
            group,
          );
        if (item.marker === "diamond")
          svgNode(
            "polygon",
            {
              points: `${px},${py - 5.4} ${px + 5.4},${py} ${px},${py + 5.4} ${px - 5.4},${py}`,
              ...common,
            },
            group,
          );
        if (item.marker === "circle")
          svgNode(
            "circle",
            { cx: px, cy: py, r: 4.8, fill: item.color, stroke: item.color },
            group,
          );
      });
      const final = item[metric][3];
      const offset =
        metric === "score" ? { 1: 3, 4: 12, 8: -5, 16: -5 }[item.count] : 3;
      const endpoint = svgNode(
        "text",
        {
          x: 272,
          y: y(final) + offset,
          fill: item.color,
          "font-size": 10,
          "font-weight": 700,
        },
        group,
      );
      endpoint.textContent = metric === "success" ? `${final}%` : final;
    });
  };
  makeChart("success", 0);
  makeChart("score", 40);
  scalingDashboard.classList.add("is-animated");
  const tiles = [...scalingDashboard.querySelectorAll("#scaling-fleet span")];
  const stageButtons = [
    ...scalingDashboard.querySelectorAll("[data-scale-step]"),
  ];
  const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
  let stage = 16;
  let started = false;
  let automatic = false;
  let inView = false;
  let timer;
  const clearStageTimer = () => {
    clearTimeout(timer);
    timer = undefined;
  };
  const showStage = (count) => {
    stage = count;
    tiles.forEach((tile, index) =>
      tile.classList.toggle("is-active", index < count),
    );
    scalingDashboard.querySelector("#scaling-count").textContent = count;
    scalingDashboard
      .querySelector("#scaling-fleet")
      .setAttribute("aria-label", `${count} of 16 robots active`);
    scalingDashboard.querySelectorAll("[data-scale-series]").forEach((item) => {
      const revealed = Number(item.dataset.scaleSeries) <= count;
      item.classList.toggle("is-revealed", revealed);
      item.setAttribute("aria-hidden", String(!revealed));
    });
    scalingDashboard.querySelector(".scale-bars").setAttribute(
      "aria-label",
      `Autonomous successes in 10 trials: ${series
        .filter((item) => item.count <= count)
        .map((item) => `${item.count} robots ${item.success[3] / 10} of 10`)
        .join("; ")}`,
    );
    scalingDashboard
      .querySelectorAll(".scaling-svg-host svg")
      .forEach((svg) => {
        const metric = svg.dataset.metric;
        svg.setAttribute(
          "aria-label",
          `${metric === "success" ? "Success rate percent" : "Mean score"} at 6K, 14K, 30K, and 50K training steps, log scale. ${series
            .filter((item) => item.count <= count)
            .map((item) => `R${item.count}: ${item[metric].join(", ")}`)
            .join("; ")}.`,
        );
      });
    stageButtons.forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(Number(button.dataset.scaleStep) === count),
      ),
    );
  };
  const advance = () => {
    clearStageTimer();
    if (!automatic || !inView || document.hidden || motionQuery.matches) return;
    const next = counts[counts.indexOf(stage) + 1];
    if (!next) {
      automatic = false;
      return;
    }
    timer = setTimeout(() => {
      showStage(next);
      advance();
    }, 1050);
  };
  const updateVisibility = (visible) => {
    inView = visible;
    if (!visible) clearStageTimer();
    else if (!started) {
      started = true;
      if (!motionQuery.matches) {
        showStage(1);
        automatic = true;
        advance();
      }
    } else if (automatic) advance();
  };
  if (typeof IntersectionObserver === "function") {
    new IntersectionObserver(
      ([entry]) => updateVisibility(entry.isIntersecting),
      { threshold: 0.18 },
    ).observe(scalingDashboard.querySelector(".scaling-charts-panel"));
  } else {
    const checkVisibility = () => {
      const box = scalingDashboard
        .querySelector(".scaling-charts-panel")
        .getBoundingClientRect();
      updateVisibility(
        box.top < innerHeight * 0.82 && box.bottom > innerHeight * 0.18,
      );
    };
    addEventListener("scroll", checkVisibility, { passive: true });
    addEventListener("resize", checkVisibility, { passive: true });
    checkVisibility();
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearStageTimer();
    else if (automatic) advance();
  });
  motionQuery.addEventListener?.("change", () => {
    if (motionQuery.matches) {
      automatic = false;
      clearStageTimer();
      showStage(16);
    }
  });
  stageButtons.forEach((button) =>
    button.addEventListener("click", () => {
      automatic = false;
      clearStageTimer();
      showStage(Number(button.dataset.scaleStep));
    }),
  );
  scalingDashboard
    .querySelector("#scaling-replay")
    .addEventListener("click", () => {
      clearStageTimer();
      if (motionQuery.matches) {
        showStage(16);
        return;
      }
      showStage(1);
      automatic = true;
      advance();
    });
  showStage(16);
}
