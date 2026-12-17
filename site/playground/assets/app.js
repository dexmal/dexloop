import * as THREE from "three";
import { OrbitControls } from "./vendor/OrbitControls.js";
import { GLTFLoader } from "./vendor/GLTFLoader.js";

// =========================================================
// Real 3D DOS-W1 Dual-Arm Pick-and-Place Video Stage
// =========================================================
const i18n = {
  zh: {
    "top.sub": "Dexmal Mirror 交互演示",
    "btn.reset": "重置",
    "btn.direct": "看视频",
    disclaimer: "浏览器抓取动画 · 录制视频 · 不连接真实机器人",
    "phase.fallback": "当前轨迹不可达，已直接打开视频",
    "phase.failed": "3D 加载失败，可直接选择下方视频",
    "btn.random": "随机选择",
    "top.back": "返回主站预览",
    loading: "正在加载 Dexmal Mirror 真实 3D 模型…",
    "phase.ready": "点击桌面任意任务方块，Dexmal Mirror 自动抓取至播放区",
    "phase.returning": "正在将上一个方块归位…",
    "phase.approaching": "机械臂接近目标方块…",
    "phase.grasping": "夹爪闭合抓取方块…",
    "phase.carrying": "正在搬运至中央薄荷播放工位…",
    "phase.placing": "平稳放置到指定播放区…",
    "phase.playing": "已放置到位 · 正在播放任务视频",
    "hud.hint": "左键点击方块抓取 · 拖拽空白处旋转视角 · 滚轮缩放",
  },
  en: {
    "top.sub": "Dexmal Mirror Task Explorer",
    "btn.reset": "Reset",
    "btn.direct": "Video only",
    disclaimer: "Illustrative animation · Recorded clips · No robot connection",
    "phase.fallback": "Trajectory unavailable. Showing the video directly.",
    "phase.failed": "3D unavailable. Choose a video below.",
    "btn.random": "Surprise me",
    "top.back": "Back to Site",
    loading: "Loading Dexmal Mirror 3D robot model…",
    "phase.ready":
      "Click any task cube on the table for Dexmal Mirror to pick & place",
    "phase.returning": "Returning previous cube to its slot…",
    "phase.approaching": "Approaching target task cube…",
    "phase.grasping": "Closing parallel jaws to grasp…",
    "phase.carrying": "Carrying cube to Mint Playback Dock…",
    "phase.placing": "Placing cube onto playback dock…",
    "phase.playing": "Placed on dock · Playing rollout video",
    "hud.hint": "Click a cube to pick · Drag to orbit · Scroll to zoom",
  },
};

// 6 Task Cubes laid out cleanly on the workbench (3 on left side -> Right arm; 3 on right side -> Left arm)
// Note: Robot faces +Z toward viewer, so robot's RIGHT arm is at -X (viewer left) and LEFT arm is at +X (viewer right)
const TABLE_Y = 0.49;
const CUBE_SIZE = 0.06;
const CUBE_Y = TABLE_Y + CUBE_SIZE / 2;
const DOCK_POS = new THREE.Vector3(0.0, CUBE_Y + 0.008, 0.72);

const TASKS = [
  // Left workbench 3x2 grid -> Right arm ("r", -X)
  {
    id: "fold-clothes",
    zh: "双臂叠衣",
    en: "Fold Clothes",
    arm: "r",
    home: new THREE.Vector3(-0.19, CUBE_Y, 0.61),
    video: "../assets/media/videos/fold-clothes.mp4",
    poster: "../assets/media/tasks/video-fold-clothes.jpg",
    start: 1.0,
    crop: "",
  },
  {
    id: "makeup-bag",
    zh: "收纳化妆包",
    en: "Pack Makeup",
    arm: "r",
    home: new THREE.Vector3(-0.3, CUBE_Y, 0.61),
    video: "../assets/media/videos/makeup-bag.mp4",
    poster: "../assets/media/tasks/video-makeup-bag.jpg",
    start: 1.0,
    crop: "",
  },
  {
    id: "drawer",
    zh: "抽屉收纳",
    en: "Organize Drawer",
    arm: "r",
    home: new THREE.Vector3(-0.41, CUBE_Y, 0.61),
    video: "../assets/media/videos/drawer.mp4",
    poster: "../assets/media/tasks/video-drawer.jpg",
    start: 1.0,
    crop: "",
  },
  {
    id: "make-sandwich",
    zh: "制作三明治",
    en: "Make Sandwich",
    arm: "r",
    home: new THREE.Vector3(-0.19, CUBE_Y, 0.76),
    video: "../assets/media/videos/make-sandwich.mp4",
    poster: "../assets/media/tasks/video-make-sandwich.jpg",
    start: 1.5,
    crop: "",
  },
  {
    id: "pens",
    zh: "双臂插笔",
    en: "Store Pens",
    arm: "r",
    home: new THREE.Vector3(-0.3, CUBE_Y, 0.76),
    video: "../assets/media/videos/pen-handover.mp4",
    poster: "../assets/media/tasks/video-pen-handover.jpg",
    start: 1.0,
    crop: "",
  },
  {
    id: "bag-objects",
    zh: "纸袋装物",
    en: "Bag Objects",
    arm: "r",
    home: new THREE.Vector3(-0.41, CUBE_Y, 0.76),
    video: "../assets/media/videos/bag-objects.mp4",
    poster: "../assets/media/tasks/video-bag-objects.jpg",
    start: 1.5,
    crop: "",
  },
  // Right workbench 3x2 grid -> Left arm ("l", +X)
  {
    id: "tray",
    zh: "托盘理物",
    en: "Hold Tray",
    arm: "l",
    home: new THREE.Vector3(0.19, CUBE_Y, 0.61),
    video: "../assets/media/videos/tray.mp4",
    poster: "../assets/media/tasks/video-tray.jpg",
    start: 1.0,
    crop: "",
  },
  {
    id: "stack-bowls",
    zh: "叠碗理盘",
    en: "Stack Bowls",
    arm: "l",
    home: new THREE.Vector3(0.3, CUBE_Y, 0.61),
    video: "../assets/media/videos/stack-bowls-3.mp4",
    poster: "../assets/media/tasks/video-stack-bowls-3.jpg",
    start: 1.0,
    crop: "",
  },
  {
    id: "sweep-trash",
    zh: "清扫垃圾",
    en: "Sweep Trash",
    arm: "l",
    home: new THREE.Vector3(0.41, CUBE_Y, 0.61),
    video: "../assets/media/videos/sweep-trash.mp4",
    poster: "../assets/media/tasks/video-sweep-trash.jpg",
    start: 1.0,
    crop: "",
  },
  {
    id: "toast-grill",
    zh: "烤面包煎火腿",
    en: "Toast & Grill",
    arm: "l",
    home: new THREE.Vector3(0.19, CUBE_Y, 0.76),
    video: "../assets/media/videos/toast-grill.mp4",
    poster: "../assets/media/tasks/video-toast-grill.jpg",
    start: 1.5,
    crop: "",
  },
  {
    id: "pack-backpack",
    zh: "整理书包",
    en: "Pack Backpack",
    arm: "l",
    home: new THREE.Vector3(0.3, CUBE_Y, 0.76),
    video: "../assets/media/videos/pack-backpack.mp4",
    poster: "../assets/media/tasks/video-pack-backpack.jpg",
    start: 2.0,
    crop: "",
  },
  {
    id: "pack-toolbox",
    zh: "整理工具箱",
    en: "Pack Toolbox",
    arm: "l",
    home: new THREE.Vector3(0.41, CUBE_Y, 0.76),
    video: "../assets/media/videos/pack-toolbox.mp4",
    poster: "../assets/media/tasks/video-pack-toolbox.jpg",
    start: 2.0,
    crop: "",
  },
];

const CHINESE_ENABLED = false;
let lang = CHINESE_ENABLED
  ? new URLSearchParams(location.search).get("lang") || "en"
  : "en";
let currentPhaseKey = "phase.ready";

const stageEl = document.getElementById("canvas-stage");
const params = new URLSearchParams(location.search);
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const directMode = document.getElementById("direct-mode");
directMode.checked = reducedMotion || params.get("mode") === "video";
if (params.get("embed") === "1") document.body.classList.add("is-embedded");
let robotReady = false;
let sceneVisible = true;
const loadingEl = document.getElementById("loading-overlay");
const hudDot = document.getElementById("hud-dot");
const hudPhase = document.getElementById("hud-phase");
const theaterEl = document.getElementById("video-theater");
const theaterTitle = document.getElementById("theater-title");
const theaterRate = document.getElementById("theater-rate");
const theaterVideo = document.getElementById("theater-video");
const theaterClose = document.getElementById("theater-close");
const dockBar = document.getElementById("task-dock");
const btnRandom = document.getElementById("btn-random-pick");

function setPhase(key, busy = false) {
  currentPhaseKey = key;
  hudPhase.textContent = i18n[lang][key] || key;
  hudDot.classList.toggle("is-busy", busy);
}

function setLang(next) {
  lang = CHINESE_ENABLED && Object.hasOwn(i18n, next) ? next : "en";
  document.documentElement.lang = lang;
  const dict = i18n[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = dict[el.dataset.i18n];
    if (val !== undefined) el.textContent = val;
  });
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
  hudPhase.textContent = dict[currentPhaseKey] || "";
  document
    .querySelectorAll(".brand, .back-link")
    .forEach((a) => (a.href = `../?lang=${lang}#explore`));
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  history.replaceState(null, "", url);
  theaterClose.setAttribute(
    "aria-label",
    lang === "zh" ? "关闭视频" : "Close video",
  );
  dockBar.querySelectorAll(".dock-chip").forEach((btn, idx) => {
    btn.querySelector("span").textContent =
      lang === "zh" ? TASKS[idx].zh : TASKS[idx].en;
  });
  if (dockedTask) {
    theaterTitle.textContent = lang === "zh" ? dockedTask.zh : dockedTask.en;
  }
}

// =========================================================
// Three.js Bright Dexmal Studio Scene
// =========================================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf3faf8);
scene.fog = new THREE.Fog(0xf3faf8, 3.2, 7.5);

const camera = new THREE.PerspectiveCamera(
  38,
  stageEl.clientWidth / stageEl.clientHeight,
  0.05,
  20,
);
camera.position.set(
  0.05,
  stageEl.clientWidth < 600 ? 1.75 : 1.38,
  stageEl.clientWidth < 600 ? 3.4 : 2.08,
);

let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "low-power",
  });
} catch {
  throw new Error("WebGL unavailable");
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(stageEl.clientWidth, stageEl.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
stageEl.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enableZoom = params.get("embed") !== "1";
controls.dampingFactor = 0.06;
controls.target.set(0, 0.62, 0.56);
controls.minDistance = 0.9;
controls.maxDistance = 3.8;
controls.maxPolarAngle = Math.PI * 0.485;
controls.update();

// Bright Daylight Studio Lighting
scene.add(new THREE.HemisphereLight(0xffffff, 0xe4f5f1, 1.45));

const keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
keyLight.position.set(1.6, 2.8, 2.2);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.near = 0.5;
keyLight.shadow.camera.far = 7.0;
keyLight.shadow.camera.left = -1.4;
keyLight.shadow.camera.right = 1.4;
keyLight.shadow.camera.top = 1.4;
keyLight.shadow.camera.bottom = -1.4;
keyLight.shadow.bias = -0.0005;
keyLight.shadow.normalBias = 0.02;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xcbf5ef, 0.75);
fillLight.position.set(-1.8, 1.6, 1.0);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0x00c8b4, 0.45);
rimLight.position.set(0.0, 2.0, -1.6);
scene.add(rimLight);

// Studio Floor
const floorGeo = new THREE.PlaneGeometry(14, 14);
const floorMat = new THREE.MeshStandardMaterial({
  color: 0xeef8f5,
  roughness: 0.92,
  metalness: 0.0,
});
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const floorGrid = new THREE.GridHelper(6, 24, 0xbfe8e1, 0xdcf1ed);
floorGrid.position.y = 0.001;
scene.add(floorGrid);

// =========================================================
// Architectural Robotics Workbench + Center Mint Playback Dock
// =========================================================
const tableGroup = new THREE.Group();
scene.add(tableGroup);

const TABLE_W = 1.16;
const TABLE_D = 0.56;
const TABLE_THICK = 0.032;
const TABLE_Z = 0.74;

const tableTopMat = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 0.35,
  metalness: 0.04,
});
const tableTop = new THREE.Mesh(
  new THREE.BoxGeometry(TABLE_W, TABLE_THICK, TABLE_D),
  tableTopMat,
);
tableTop.position.set(0, TABLE_Y - TABLE_THICK / 2, TABLE_Z);
tableTop.receiveShadow = true;
tableTop.castShadow = true;
tableGroup.add(tableTop);

// Subtle mint rim along front of table
const tableTrim = new THREE.Mesh(
  new THREE.BoxGeometry(TABLE_W + 0.004, 0.008, TABLE_D + 0.004),
  new THREE.MeshStandardMaterial({ color: 0xb7ebe3, roughness: 0.4 }),
);
tableTrim.position.set(0, TABLE_Y - TABLE_THICK + 0.004, TABLE_Z);
tableGroup.add(tableTrim);

// Slender studio table legs
const legMat = new THREE.MeshStandardMaterial({
  color: 0xd6e6e3,
  roughness: 0.45,
  metalness: 0.25,
});
const legH = TABLE_Y - TABLE_THICK;
for (const lx of [-TABLE_W / 2 + 0.06, TABLE_W / 2 - 0.06]) {
  for (const lz of [
    TABLE_Z - TABLE_D / 2 + 0.05,
    TABLE_Z + TABLE_D / 2 - 0.05,
  ]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, legH, 20),
      legMat,
    );
    leg.position.set(lx, legH / 2, lz);
    leg.castShadow = true;
    tableGroup.add(leg);
  }
}

// Center Designated Playback Dock (Target Place Pad)
const dockPad = new THREE.Mesh(
  new THREE.CylinderGeometry(0.095, 0.102, 0.008, 40),
  new THREE.MeshStandardMaterial({
    color: 0xe9faf7,
    roughness: 0.3,
    metalness: 0.08,
  }),
);
dockPad.position.set(DOCK_POS.x, TABLE_Y + 0.004, DOCK_POS.z);
dockPad.receiveShadow = true;
tableGroup.add(dockPad);

const dockRingMat = new THREE.MeshBasicMaterial({
  color: 0x00c8b4,
  transparent: true,
  opacity: 0.85,
  side: THREE.DoubleSide,
});
const dockRing = new THREE.Mesh(
  new THREE.RingGeometry(0.086, 0.098, 48),
  dockRingMat,
);
dockRing.rotation.x = -Math.PI / 2;
dockRing.position.set(DOCK_POS.x, TABLE_Y + 0.009, DOCK_POS.z);
tableGroup.add(dockRing);

const dockPulseRing = new THREE.Mesh(
  new THREE.RingGeometry(0.102, 0.112, 48),
  new THREE.MeshBasicMaterial({
    color: 0x00c8b4,
    transparent: true,
    opacity: 0.35,
    side: THREE.DoubleSide,
  }),
);
dockPulseRing.rotation.x = -Math.PI / 2;
dockPulseRing.position.set(DOCK_POS.x, TABLE_Y + 0.0085, DOCK_POS.z);
tableGroup.add(dockPulseRing);

// =========================================================
// 6 Laid-Out 3D Task Cubes with Real Scene Textures
// =========================================================
const texLoader = new THREE.TextureLoader();
const cubeMeshes = [];
const cubeById = new Map();
const dockChips = [];

function createCubeLabelCanvas(title, rate) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#00c8b4";
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 236, 236);
  ctx.fillStyle = "#007e71";
  ctx.font = "bold 46px -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(rate, 128, 122);
  ctx.fillStyle = "#141c21";
  ctx.font = "600 28px PingFang SC, -apple-system, sans-serif";
  ctx.fillText(title.slice(0, 6), 128, 178);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const cubeGeo = new THREE.BoxGeometry(CUBE_SIZE, CUBE_SIZE, CUBE_SIZE);

TASKS.forEach((task, idx) => {
  const posterTex = task.poster
    ? texLoader.load(task.poster)
    : createCubeLabelCanvas(task.zh, "ARK");
  posterTex.colorSpace = THREE.SRGBColorSpace;
  const sideTex = createCubeLabelCanvas(task.zh, "ARK");

  const sideMat = new THREE.MeshStandardMaterial({
    map: sideTex,
    roughness: 0.28,
    metalness: 0.0,
  });
  const topMat = new THREE.MeshStandardMaterial({
    map: posterTex,
    roughness: 0.24,
    metalness: 0.0,
  });

  // BoxGeometry face order: +X, -X, +Y (top), -Y, +Z (front), -Z
  const mats = [sideMat, sideMat, topMat, sideMat, topMat.clone(), sideMat];
  const mesh = new THREE.Mesh(cubeGeo, mats);
  mesh.position.copy(task.home);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData = { task, topMat, posterTex, home: task.home.clone() };
  scene.add(mesh);
  cubeMeshes.push(mesh);
  cubeById.set(task.id, mesh);

  // Subtle slot ring on the tabletop under each cube's home position
  const slotRing = new THREE.Mesh(
    new THREE.RingGeometry(0.046, 0.052, 32),
    new THREE.MeshBasicMaterial({
      color: 0xc2e6df,
      side: THREE.DoubleSide,
    }),
  );
  slotRing.rotation.x = -Math.PI / 2;
  slotRing.position.set(task.home.x, TABLE_Y + 0.002, task.home.z);
  tableGroup.add(slotRing);

  // Quick selection pill in bottom dock
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "dock-chip";
  chip.innerHTML = `<span>${lang === "zh" ? task.zh : task.en}</span><em>${String(idx + 1).padStart(2, "0")}</em>`;
  chip.addEventListener("click", () => requestPickAndPlace(task));
  dockBar.appendChild(chip);
  dockChips.push(chip);
});

// =========================================================
// DOS-W1 Real URDF Model Loading & 6-DOF Kinematics / DLS IK
// =========================================================
const robotGroup = new THREE.Group();
// Place wheels on y=0 and face +Z toward the workbench & viewer
robotGroup.position.set(0, 0.268, 0.0);
robotGroup.rotation.y = Math.PI / 2;
scene.add(robotGroup);

let jointsMeta = null;
const jointNodes = {};
const arms = {
  l: {
    jointNames: [
      "l_link_joint1",
      "l_link_joint2",
      "l_link_joint3",
      "l_link_joint4",
      "l_link_joint5",
      "l_link_joint6",
    ],
    gripLeft: "l_endleft_joint",
    gripRight: "l_endright_joint",
    q: [0.0, -0.55, 1.05, 0.0, 0.72, 0.0],
    qReady: [0.18, -0.55, 1.05, 0.0, 0.72, 0.0],
    grip: 0.032,
    tipMarker: null,
    link6Node: null,
  },
  r: {
    jointNames: [
      "r_link_joint1",
      "r_link_joint2",
      "r_link_joint3",
      "r_link_joint4",
      "r_link_joint5",
      "r_link_joint6",
    ],
    gripLeft: "r_endleft_joint",
    gripRight: "r_endright_joint",
    q: [0.0, -0.55, 1.05, 0.0, 0.72, 0.0],
    qReady: [-0.18, -0.55, 1.05, 0.0, 0.72, 0.0],
    grip: 0.032,
    tipMarker: null,
    link6Node: null,
  },
};

function applyArmJoints(side) {
  const arm = arms[side];
  if (!jointsMeta) return;
  for (let i = 0; i < 6; i++) {
    const jn = arm.jointNames[i];
    const node = jointNodes[jn];
    const meta = jointsMeta[jn];
    if (!node || !meta) continue;
    const ax = new THREE.Vector3(...meta.axis).normalize();
    node.quaternion.setFromAxisAngle(ax, arm.q[i]);
  }
  // Parallel-jaw prismatic fingers (left moves in [-0.04, 0], right in [0, 0.04])
  const glNode = jointNodes[arm.gripLeft];
  const grNode = jointNodes[arm.gripRight];
  if (glNode && jointsMeta[arm.gripLeft]) {
    const ax = new THREE.Vector3(...jointsMeta[arm.gripLeft].axis).normalize();
    glNode.position.copy(ax).multiplyScalar(-arm.grip);
  }
  if (grNode && jointsMeta[arm.gripRight]) {
    const ax = new THREE.Vector3(...jointsMeta[arm.gripRight].axis).normalize();
    grNode.position.copy(ax).multiplyScalar(arm.grip);
  }
}

// Numerical 6-DOF Damped-Least-Squares (Position + Gripper Pointing Down) IK Solver
const _tmpPos = new THREE.Vector3();
const _tmpPos2 = new THREE.Vector3();
const _tmpDown = new THREE.Vector3();
const _tmpDown2 = new THREE.Vector3();
const _worldDown = new THREE.Vector3(0, -1, 0);

function getTipPose(arm, outPos, outDir) {
  robotGroup.updateMatrixWorld(true);
  arm.tipMarker.getWorldPosition(outPos);
  // In DOS-W1 link6 frame, wrist mount is at z=-0.126 and gripper fingers extend toward +Z (z~+0.024)
  outDir.set(0, 0, 1).transformDirection(arm.tipMarker.matrixWorld).normalize();
}

function solveArmIK(side, targetWorldPos, qInit, iterations = 160) {
  const arm = arms[side];
  const savedQ = [...arm.q];
  arm.q = [...qInit];

  const eps = 0.004;
  const lambda = 0.08;
  const orientWeight = 0.025;

  for (let iter = 0; iter < iterations; iter++) {
    applyArmJoints(side);
    getTipPose(arm, _tmpPos, _tmpDown);

    const errPos = targetWorldPos.clone().sub(_tmpPos);
    const errDir = _worldDown
      .clone()
      .sub(_tmpDown)
      .multiplyScalar(orientWeight);
    if (errPos.length() < 0.003 && errDir.length() < 0.015) break;

    const e = [errPos.x, errPos.y, errPos.z, errDir.x, errDir.y, errDir.z];

    // 6x6 numerical Jacobian (columns for joints 0..5)
    const J = [];
    for (let j = 0; j < 6; j++) {
      const orig = arm.q[j];
      arm.q[j] = orig + eps;
      applyArmJoints(side);
      getTipPose(arm, _tmpPos2, _tmpDown2);
      arm.q[j] = orig;

      const dp = _tmpPos2.sub(_tmpPos).divideScalar(eps);
      const dd = _tmpDown2.sub(_tmpDown).multiplyScalar(orientWeight / eps);
      J.push([dp.x, dp.y, dp.z, dd.x, dd.y, dd.z]);
    }

    const A = Array.from({ length: 6 }, (_, r) =>
      Array.from({ length: 7 }, (_, c) =>
        c === 6
          ? e[r]
          : J.reduce((sum, col) => sum + col[r] * col[c], 0) +
            (r === c ? lambda * lambda : 0),
      ),
    );
    for (let pivot = 0; pivot < 6; pivot++) {
      let best = pivot;
      for (let r = pivot + 1; r < 6; r++)
        if (Math.abs(A[r][pivot]) > Math.abs(A[best][pivot])) best = r;
      [A[pivot], A[best]] = [A[best], A[pivot]];
      const divisor = A[pivot][pivot];
      for (let c = pivot; c < 7; c++) A[pivot][c] /= divisor;
      for (let r = 0; r < 6; r++)
        if (r !== pivot) {
          const factor = A[r][pivot];
          for (let c = pivot; c < 7; c++) A[r][c] -= factor * A[pivot][c];
        }
    }
    for (let j = 0; j < 6; j++) {
      const step = Math.max(
        -0.15,
        Math.min(
          0.15,
          J[j].reduce((sum, value, r) => sum + value * A[r][6], 0),
        ),
      );
      const meta = jointsMeta[arm.jointNames[j]];
      arm.q[j] = Math.min(meta.upper, Math.max(meta.lower, arm.q[j] + step));
    }
  }

  applyArmJoints(side);
  getTipPose(arm, _tmpPos, _tmpDown);
  const residual = targetWorldPos.distanceTo(_tmpPos);
  stageEl.dataset.ikResidual = residual.toFixed(5);
  const solvedQ = [...arm.q];
  arm.q = savedQ;
  applyArmJoints(side);
  if (robotReady && residual > 0.01)
    throw new Error("Unreachable illustrative waypoint");
  return solvedQ;
}

// =========================================================
// Pick-and-Place Trajectory Queue & Video Playback
// =========================================================
let dockedTask = null;
let carriedCube = null;
let carriedArm = null;
let animSegments = [];
let currentSegment = null;
let queuedTask = null;
let activeCubeVideoTex = null;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function enqueueArmMove(
  side,
  targetQ,
  targetGrip,
  durationMs,
  phaseKey,
  onEnd,
) {
  animSegments.push({
    side,
    startQ: null,
    targetQ,
    startGrip: null,
    targetGrip,
    durationMs,
    elapsed: 0,
    phaseKey,
    onEnd,
  });
}

function openVideoForTask(task) {
  dockedTask = task;
  theaterTitle.textContent = lang === "zh" ? task.zh : task.en;
  theaterRate.textContent = "";
  theaterEl.hidden = false;
  document.getElementById("video-error").hidden = true;

  theaterVideo.className = "";
  theaterVideo.poster = task.poster;
  theaterVideo.src = task.video;
  const applyStart = () => {
    try {
      if (
        task.start &&
        theaterVideo.duration &&
        task.start < theaterVideo.duration - 0.5
      ) {
        theaterVideo.currentTime = task.start;
      }
    } catch {
      /* ignore */
    }
  };
  theaterVideo.onloadedmetadata = applyStart;
  theaterVideo.play().catch(() => {});
  theaterEl.classList.add("is-open");

  // Also map live VideoTexture onto the placed cube's top & front faces!
  const cube = cubeById.get(task.id);
  if (cube) {
    if (activeCubeVideoTex) activeCubeVideoTex.dispose();
    activeCubeVideoTex = new THREE.VideoTexture(theaterVideo);
    activeCubeVideoTex.colorSpace = THREE.SRGBColorSpace;
    cube.material[2].map = activeCubeVideoTex;
    cube.material[4].map = activeCubeVideoTex;
    cube.material[2].needsUpdate = true;
    cube.material[4].needsUpdate = true;
  }

  dockChips.forEach((chip, i) => {
    chip.classList.toggle("is-active", TASKS[i].id === task.id);
    chip.setAttribute("aria-pressed", String(TASKS[i].id === task.id));
  });
  setPhase("phase.playing", false);
}

function restoreCubePoster(task) {
  const cube = cubeById.get(task.id);
  if (!cube) return;
  cube.material[2].map = cube.userData.posterTex;
  cube.material[4].map = cube.userData.posterTex;
  cube.material[2].needsUpdate = true;
  cube.material[4].needsUpdate = true;
}

function buildPickPlacePlan(task) {
  // 1. If another cube is currently sitting on the Playback Dock, return it home first!
  if (dockedTask && dockedTask.id !== task.id) {
    const oldTask = dockedTask;
    const oldCube = cubeById.get(oldTask.id);
    const oldSide = oldTask.arm;
    const oldArm = arms[oldSide];

    theaterEl.classList.remove("is-open");
    theaterVideo.pause();
    restoreCubePoster(oldTask);
    dockedTask = null;

    const qHoverDock = solveArmIK(
      oldSide,
      DOCK_POS.clone().add(new THREE.Vector3(0, 0.15, 0)),
      oldArm.qReady,
    );
    const qGraspDock = solveArmIK(
      oldSide,
      DOCK_POS.clone().add(new THREE.Vector3(0, 0, 0)),
      qHoverDock,
    );
    const qLiftDock = solveArmIK(
      oldSide,
      DOCK_POS.clone().add(new THREE.Vector3(0, 0.17, 0)),
      qGraspDock,
    );
    const qHoverHome = solveArmIK(
      oldSide,
      oldTask.home.clone().add(new THREE.Vector3(0, 0.16, 0)),
      qLiftDock,
    );
    const qPlaceHome = solveArmIK(
      oldSide,
      oldTask.home.clone().add(new THREE.Vector3(0, 0, 0)),
      qHoverHome,
    );

    enqueueArmMove(oldSide, qHoverDock, 0.036, 420, "phase.returning");
    enqueueArmMove(oldSide, qGraspDock, 0.036, 300, "phase.returning");
    enqueueArmMove(
      oldSide,
      qGraspDock,
      CUBE_SIZE / 2,
      180,
      "phase.returning",
      () => {
        carriedCube = oldCube;
        carriedArm = oldSide;
        oldArm.tipMarker.attach(oldCube);
      },
    );
    enqueueArmMove(oldSide, qLiftDock, CUBE_SIZE / 2, 280, "phase.returning");
    enqueueArmMove(oldSide, qHoverHome, CUBE_SIZE / 2, 420, "phase.returning");
    enqueueArmMove(oldSide, qPlaceHome, CUBE_SIZE / 2, 280, "phase.returning");
    enqueueArmMove(oldSide, qPlaceHome, 0.036, 160, "phase.returning", () => {
      scene.attach(oldCube);
      oldCube.position.copy(oldTask.home);
      oldCube.rotation.set(0, 0, 0);
      carriedCube = null;
      carriedArm = null;
    });
    enqueueArmMove(oldSide, oldArm.qReady, 0.032, 360, "phase.returning");
  } else if (dockedTask && dockedTask.id === task.id) {
    // Already on dock — simply ensure theater is open and playing
    openVideoForTask(task);
    return;
  }

  // 2. Pick newly chosen cube from its slot and place onto the Center Mint Playback Dock!
  const cube = cubeById.get(task.id);
  const side = task.arm;
  const arm = arms[side];

  const qHoverCube = solveArmIK(
    side,
    task.home.clone().add(new THREE.Vector3(0, 0.16, 0)),
    arm.qReady,
  );
  const qGraspCube = solveArmIK(
    side,
    task.home.clone().add(new THREE.Vector3(0, 0, 0)),
    qHoverCube,
  );
  const qLiftCube = solveArmIK(
    side,
    task.home.clone().add(new THREE.Vector3(0, 0.19, 0)),
    qGraspCube,
  );
  const qHoverDock = solveArmIK(
    side,
    DOCK_POS.clone().add(new THREE.Vector3(0, 0.19, 0)),
    qLiftCube,
  );
  const qPlaceDock = solveArmIK(
    side,
    DOCK_POS.clone().add(new THREE.Vector3(0, 0, 0)),
    qHoverDock,
  );

  enqueueArmMove(side, qHoverCube, 0.036, 480, "phase.approaching");
  enqueueArmMove(side, qGraspCube, 0.036, 340, "phase.approaching");
  enqueueArmMove(side, qGraspCube, CUBE_SIZE / 2, 220, "phase.grasping", () => {
    carriedCube = cube;
    carriedArm = side;
    arm.tipMarker.attach(cube);
  });
  enqueueArmMove(side, qLiftCube, CUBE_SIZE / 2, 340, "phase.carrying");
  enqueueArmMove(side, qHoverDock, CUBE_SIZE / 2, 520, "phase.carrying");
  enqueueArmMove(side, qPlaceDock, CUBE_SIZE / 2, 360, "phase.placing");
  enqueueArmMove(side, qPlaceDock, 0.036, 200, "phase.placing", () => {
    scene.attach(cube);
    cube.position.copy(DOCK_POS);
    cube.rotation.set(0, 0, 0);
    carriedCube = null;
    carriedArm = null;
    openVideoForTask(task);
  });
  enqueueArmMove(side, arm.qReady, 0.032, 460, "phase.playing");
}

function requestPickAndPlace(task) {
  if (directMode.checked || !robotReady) {
    resetScene();
    openVideoForTask(task);
    return;
  }
  dockChips.forEach((chip) => chip.removeAttribute("data-queued"));
  if (currentSegment || animSegments.length) {
    queuedTask = task;
    dockChips[TASKS.indexOf(task)].dataset.queued = "true";
    return;
  }
  try {
    buildPickPlacePlan(task);
  } catch {
    resetScene();
    openVideoForTask(task);
    setPhase("phase.fallback");
  }
}

function resetScene() {
  animSegments = [];
  currentSegment = null;
  queuedTask = null;
  theaterVideo.pause();
  theaterEl.hidden = true;
  theaterEl.classList.remove("is-open");
  for (const task of TASKS) {
    const cube = cubeById.get(task.id);
    scene.attach(cube);
    cube.position.copy(task.home);
    cube.rotation.set(0, 0, 0);
    cube.scale.setScalar(1);
    restoreCubePoster(task);
  }
  if (activeCubeVideoTex) {
    activeCubeVideoTex.dispose();
    activeCubeVideoTex = null;
  }
  carriedCube = null;
  carriedArm = null;
  dockedTask = null;
  for (const side of ["l", "r"]) {
    arms[side].q = [...arms[side].qReady];
    arms[side].grip = 0.036;
    applyArmJoints(side);
  }
  dockChips.forEach((chip) => {
    chip.classList.remove("is-active");
    chip.setAttribute("aria-pressed", "false");
    chip.removeAttribute("data-queued");
  });
  camera.position.set(
    0.05,
    stageEl.clientWidth < 600 ? 1.75 : 1.38,
    stageEl.clientWidth < 600 ? 3.4 : 2.08,
  );
  controls.target.set(0, 0.62, 0.56);
  controls.update();
  setPhase("phase.ready");
}
document.getElementById("reset-scene").addEventListener("click", resetScene);
directMode.addEventListener("change", resetScene);
theaterVideo.addEventListener("error", () => {
  const e = document.getElementById("video-error");
  e.hidden = false;
  e.textContent =
    lang === "zh"
      ? "视频暂时无法加载，请选择其他任务。"
      : "Video unavailable. Please choose another task.";
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    theaterEl.hidden = true;
    theaterVideo.pause();
  }
});
window.addEventListener("message", (e) => {
  if (e.origin !== location.origin || e.source !== parent) return;
  if (e.data?.type === "ark-language") setLang(e.data.lang);
  if (e.data?.type === "ark-visibility") {
    sceneVisible = e.data.visible;
    if (!sceneVisible) theaterVideo.pause();
  }
});

// Raycaster for clicking & hovering 3D task cubes on the workbench
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let hoveredCube = null;
let pointerDownXY = { x: 0, y: 0 };

function updatePointer(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

renderer.domElement.addEventListener("pointermove", (e) => {
  updatePointer(e);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(cubeMeshes, false);
  const next = hits.length ? hits[0].object : null;
  if (hoveredCube !== next) {
    if (hoveredCube) hoveredCube.scale.set(1, 1, 1);
    hoveredCube = next;
    if (hoveredCube && hoveredCube !== carriedCube) {
      hoveredCube.scale.set(1.07, 1.07, 1.07);
      renderer.domElement.style.cursor = "pointer";
    } else {
      renderer.domElement.style.cursor = "grab";
    }
  }
});

renderer.domElement.addEventListener("pointerdown", (e) => {
  pointerDownXY = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener("pointerup", (e) => {
  if (Math.hypot(e.clientX - pointerDownXY.x, e.clientY - pointerDownXY.y) > 6)
    return;
  updatePointer(e);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(cubeMeshes, false);
  if (hits.length) {
    requestPickAndPlace(hits[0].object.userData.task);
  }
});

theaterClose.addEventListener("click", () => {
  theaterEl.classList.remove("is-open");
  theaterEl.hidden = true;
  theaterVideo.pause();
  dockChips.find((c) => c.classList.contains("is-active"))?.focus();
});

btnRandom.addEventListener("click", () => {
  const pool = TASKS.filter((t) => !dockedTask || t.id !== dockedTask.id);
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  requestPickAndPlace(chosen);
});

document.querySelectorAll("[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});

// =========================================================
// Load Real DOS-W1 GLB + Joint Metadata
// =========================================================
async function loadRobot() {
  const [metaResp, gltf] = await Promise.all([
    fetch("./assets/models/dos_w1_joints.json").then((r) => {
      if (!r.ok) throw new Error("Joint metadata unavailable");
      return r.json();
    }),
    new GLTFLoader().loadAsync("./assets/models/dos_w1.glb"),
  ]);
  jointsMeta = metaResp;

  gltf.scene.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
    if (obj.name && obj.name.startsWith("joint__")) {
      jointNodes[obj.name.slice(7)] = obj;
    }
    if (obj.name === "link__robot_l_link6") arms.l.link6Node = obj;
    if (obj.name === "link__robot_r_link6") arms.r.link6Node = obj;
  });

  // Attach fingertip markers right between the parallel gripper finger tips (+Z side of link6)
  for (const side of ["l", "r"]) {
    const marker = new THREE.Object3D();
    marker.position.set(0, 0, 0.022);
    arms[side].link6Node.add(marker);
    arms[side].tipMarker = marker;
  }

  robotGroup.add(gltf.scene);

  // Set poised tabletop ready poses for both arms
  arms.l.qReady = solveArmIK(
    "l",
    new THREE.Vector3(0.28, 0.72, 0.56),
    arms.l.q,
  );
  arms.r.qReady = solveArmIK(
    "r",
    new THREE.Vector3(-0.28, 0.72, 0.56),
    arms.r.q,
  );
  arms.l.q = [...arms.l.qReady];
  arms.r.q = [...arms.r.qReady];
  applyArmJoints("l");
  applyArmJoints("r");

  loadingEl.classList.add("is-done");
  setPhase("phase.ready", false);

  robotReady = true;
  stageEl.dataset.ready = "true";
}

// =========================================================
// Render & Animation Loop
// =========================================================
let lastTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  if (document.hidden || !sceneVisible) {
    lastTime = now;
    return;
  }
  const dt = Math.min(50, now - lastTime);
  lastTime = now;

  // Step pick-and-place trajectory queue
  if (!currentSegment && animSegments.length) {
    currentSegment = animSegments.shift();
    const arm = arms[currentSegment.side];
    currentSegment.startQ = [...arm.q];
    currentSegment.startGrip = arm.grip;
    if (currentSegment.phaseKey) {
      setPhase(
        currentSegment.phaseKey,
        currentSegment.phaseKey !== "phase.playing",
      );
    }
  }

  if (currentSegment) {
    const seg = currentSegment;
    const arm = arms[seg.side];
    seg.elapsed += dt;
    const t = easeInOutCubic(Math.min(1, seg.elapsed / seg.durationMs));
    for (let i = 0; i < 6; i++) {
      arm.q[i] = seg.startQ[i] + (seg.targetQ[i] - seg.startQ[i]) * t;
    }
    arm.grip = seg.startGrip + (seg.targetGrip - seg.startGrip) * t;
    applyArmJoints(seg.side);

    if (seg.elapsed >= seg.durationMs) {
      if (seg.onEnd) seg.onEnd();
      currentSegment = null;
      if (!animSegments.length && queuedTask) {
        const nextTask = queuedTask;
        queuedTask = null;
        requestPickAndPlace(nextTask);
      }
    }
  }

  // Subtle living pulse on the Playback Dock ring
  const pulse = reducedMotion ? 1 : 1 + 0.08 * Math.sin(now * 0.004);
  dockPulseRing.scale.set(pulse, pulse, 1);
  dockPulseRing.material.opacity = dockedTask ? 0.55 : 0.25;

  controls.update();
  renderer.render(scene, camera);
}

window.addEventListener("resize", () => {
  camera.aspect = stageEl.clientWidth / stageEl.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(stageEl.clientWidth, stageEl.clientHeight);
});

setLang(lang);
loadRobot().catch((err) => {
  console.error("Failed to load DOS-W1:", err);
  loadingEl.classList.add("is-done");
  directMode.checked = true;
  setPhase("phase.failed");
});
requestAnimationFrame(animate);
if (params.has("debug"))
  window.arkDebug = {
    scene,
    robotGroup,
    arms,
    solveArmIK,
    getTipPose,
    TASKS,
    THREE,
    resetScene,
    jointNodes,
  };
