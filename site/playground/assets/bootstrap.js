const params = new URLSearchParams(location.search);
const CHINESE_ENABLED = false;
async function fallback() {
  const zh = CHINESE_ENABLED && params.get("lang") === "zh";
  document.documentElement.lang = zh ? "zh" : "en";
  document.body.replaceChildren();
  const main = document.createElement("main");
  main.style.cssText =
    "max-width:1000px;margin:0 auto;padding:30px 20px;overflow:auto";
  const back = document.createElement("a");
  back.href = `../?lang=${zh ? "zh" : "en"}#explore`;
  back.textContent = zh ? "← 返回 DexLoop" : "← Back to DexLoop";
  main.append(back);
  const title = document.createElement("h1");
  title.textContent = zh ? "任务演示视频" : "Recorded task demonstrations";
  main.append(title);
  const note = document.createElement("p");
  note.textContent = zh
    ? "录制片段；不连接真实机器人。片段标签描述画面内容，不代表评测成功率。"
    : "Recorded clips; no robot connection. Clip labels describe visible content, not measured success rates.";
  main.append(note);
  const video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.muted = true;
  video.preload = "metadata";
  video.style.cssText = "width:100%;max-height:60vh;background:#10211e";
  main.append(video);
  const status = document.createElement("p");
  status.setAttribute("role", "status");
  main.append(status);
  const list = document.createElement("div");
  list.style.cssText = "display:flex;gap:12px;flex-wrap:wrap";
  main.append(list);
  const clips = [
    ["fold-clothes", "双臂叠衣", "Fold Clothes"],
    ["makeup-bag", "收纳化妆包", "Pack Makeup"],
    ["pen-handover", "双臂插笔", "Store Pens"],
    ["tray", "托盘理物", "Hold Tray"],
    ["make-sandwich", "制作三明治", "Make Sandwich"],
    ["toast-grill", "烤面包煎火腿", "Toast & Grill"],
    ["glasses", "眼镜入盒", "Store Glasses"],
    ["shoes", "鞋盒理鞋", "Put Shoes Back"],
    ["shoelaces", "穿系鞋带", "Untie Shoelaces"],
    ["storage-box", "收纳盒盖盒", "Storage Box"],
    ["stack-bowls-3", "三色叠碗", "Stack Bowls"],
    ["sweep-trash", "清扫垃圾", "Sweep Trash"],
    ["pack-toolbox", "整理工具箱", "Pack Toolbox"],
    ["pack-backpack", "整理书包", "Pack Backpack"],
    ["stack-bowls", "叠碗理盘 · 片段 B", "Stack Bowls · Clip B"],
    ["bag-objects", "纸袋装物", "Bag Objects"],
    ["pens", "收笔入筒 · 片段 B", "Store Pens · Clip B"],
    ["drawer", "抽屉收纳", "Organize Drawer"],
  ];
  clips.forEach(([id, cn, en]) => {
    const b = document.createElement("button");
    b.textContent = zh ? cn : en;
    b.style.cssText =
      "padding:14px 22px;border:1px solid #8eaaa1;border-radius:24px;margin-top:14px";
    b.addEventListener("click", () => {
      video.src = `../assets/media/videos/${id}.mp4`;
      video.play().catch(() => {});
      status.textContent = b.textContent;
      list
        .querySelectorAll("button")
        .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    });
    list.append(b);
  });
  video.addEventListener(
    "error",
    () =>
      (status.textContent = zh
        ? "视频无法加载，请选择其他片段。"
        : "Video unavailable. Choose another clip."),
  );
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) video.pause();
  });
  document.body.append(main);
  document.body.style.overflow = "auto";
}
if (params.get("mode") === "video") fallback();
else
  import("./app.js?v=review10").catch((error) => {
    console.warn("3D unavailable; video fallback", error.message);
    fallback();
  });
