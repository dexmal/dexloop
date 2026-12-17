import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const motionTimeoutMs = 180000;
const table4 = readFileSync(
  new URL("../site/assets/data/table-4.csv", import.meta.url),
  "utf8",
)
  .trim()
  .split("\n")
  .slice(1)
  .map((line) => line.replaceAll('"', "").split(","))
  .map((cells) => ({
    task: cells[3],
    workflow: cells[4],
    hours: Number(cells[9]),
    success: Number(cells[8]),
  }));
const server = spawn("python3", [
  "scripts/serve.py",
  "--port",
  "0",
  "--base",
  "/ark/",
]);
let output = "";
server.stdout.on("data", (d) => (output += d));
server.stderr.on("data", () => {});
let browser;
const results = [],
  errors = [];
mkdirSync("artifacts", { recursive: true });
try {
  let base;
  for (let i = 0; i < 100; i++) {
    const m = output.match(/http:\/\/127\.0\.0\.1:\d+\/ark\//);
    if (m) {
      base = m[0];
      break;
    }
    await new Promise((r) => setTimeout(r, 50));
  }
  assert.ok(base, "Preview server ready");
  browser = await chromium.launch({
    ...(process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : { channel: "chrome" }),
    headless: true,
  });
  for (const [width, lang] of [
    [1440, "en"],
    [390, "zh"],
    [320, "en"],
    [768, "zh"],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height: 960 },
    });
    const p = await context.newPage();
    p.on("pageerror", (e) => errors.push(e.message));
    const requests = [];
    p.on("request", (r) => requests.push(r.url()));
    await p.goto(`${base}?lang=${lang}`);
    await p.waitForTimeout(1900);
    assert.equal(await p.locator("html").getAttribute("lang"), "en");
    assert.equal(
      await p.locator(".language-switch").isVisible(),
      false,
      "Chinese switcher stays hidden",
    );
    const startupVideos = requests.filter((url) => /\.mp4(?:[?#]|$)/.test(url));
    assert.ok(
      startupVideos.every((url) =>
        /\/assets\/media\/hero\/wall\.mp4(?:[?#]|$)/.test(url),
      ),
      "Homepage may only request the hero video before interaction",
    );
    assert.ok(
      startupVideos.length <= 1,
      "Hero preview is fetched at most once",
    );
    const wall = p.locator("#hero-wall-video");
    assert.equal(await wall.count(), 1, "Hero wall video exists");
    assert.equal(await wall.evaluate((v) => v.muted && v.loop), true);
    assert.match(
      await wall.getAttribute("poster"),
      /\/media\/hero\/wall\.webp$/,
    );
    if (width === 1440) {
      await p.waitForFunction(
        () => {
          const v = document.querySelector("#hero-wall-video");
          return v && !v.paused && v.currentTime > 0.15;
        },
        null,
        { timeout: 5000 },
      );
      const toggle = p.locator("#hero-motion-toggle");
      assert.equal(await toggle.count(), 1);
      await toggle.click();
      assert.equal(
        await wall.evaluate((v) => v.paused),
        true,
        "Hero pause control",
      );
      await toggle.click();
      await p.waitForFunction(
        () => !document.querySelector("#hero-wall-video").paused,
      );
      await p.evaluate(() => {
        const overview = document.querySelector("#research");
        scrollTo({
          top: scrollY + overview.getBoundingClientRect().top + 100,
          behavior: "instant",
        });
      });
      await p.waitForFunction(
        () => document.querySelector("#hero-wall-video").paused,
      );
    }
    const workflow = p.locator("#workflow");
    assert.equal(await workflow.count(), 1, "Workflow section is present");
    await workflow.scrollIntoViewIfNeeded();
    assert.equal(await p.locator(".wf-task-card").count(), 2);
    assert.equal(await p.locator(".wf-bar-group").count(), 4);
    assert.equal(await p.locator("#wf-table-view tbody tr").count(), 6);
    const cards = await p.locator(".wf-task-card").evaluateAll((nodes) =>
      nodes.map((card) => ({
        task: card.querySelector("h3, h4")?.textContent.trim(),
        image: card.querySelector("img")?.getAttribute("src"),
        groups: [...card.querySelectorAll(".wf-bar-group")].map((group) => ({
          values: [...group.querySelectorAll(".wf-value")].map((el) =>
            Number.parseFloat(el.textContent),
          ),
          percents: [...group.querySelectorAll(".wf-bar")].map((el) =>
            Number.parseFloat(
              el.parentElement.style.getPropertyValue("--bar-pct"),
            ),
          ),
        })),
      })),
    );
    for (const [cardIndex, card] of cards.entries()) {
      assert.match(card.image, /\/assets\/media\/tasks\/[^/]+\.webp$/);
      const rows = table4.slice(cardIndex * 3, cardIndex * 3 + 3);
      assert.equal(rows.length, 3);
      assert.deepEqual(
        card.groups[0].values,
        rows.map((row) => row.hours),
      );
      assert.deepEqual(
        card.groups[1].values,
        rows.map((row) => row.success),
      );
      for (const [groupIndex, scale] of [
        [0, 35],
        [1, 100],
      ])
        for (const [index, value] of card.groups[groupIndex].values.entries())
          assert.ok(
            Math.abs(
              card.groups[groupIndex].percents[index] - (value / scale) * 100,
            ) < 0.002,
          );
    }
    assert.equal(await p.locator("#wf-chart-view").isVisible(), true);
    await p.locator('[data-wf-view="table"]').click();
    assert.equal(await p.locator("#wf-table-view").isVisible(), true);
    assert.equal(await p.locator("#wf-chart-view").isVisible(), false);
    await p.locator('[data-wf-view="chart"]').click();
    assert.equal(await p.locator("#wf-chart-view").isVisible(), true);
    if (width <= 390) {
      await p.waitForFunction((viewportWidth) => {
        const card = document.querySelector(".wf-task-card");
        const box = card?.getBoundingClientRect();
        return box && box.left >= -1 && box.right <= viewportWidth + 1;
      }, width);
      for (const card of await p.locator(".wf-task-card").all()) {
        const lines = card.locator(".wf-bar-group");
        assert.ok(
          (await lines.count()) === 2,
          "Both workflow metrics are visible",
        );
        for (const line of await lines.all()) {
          const box = await line.boundingBox();
          assert.ok(
            box && box.width > 0,
            "Workflow chart has measurable layout",
          );
        }
      }
    }
    assert.equal(
      await p.locator('a[href="https://arxiv.org/pdf/2612.29272"]').count(),
      1,
      "One report PDF button is present",
    );
    assert.equal(
      await p.locator('a[href$=".csv"]').count(),
      0,
      "Raw CSV downloads are absent from the homepage",
    );
    assert.equal(
      await p
        .locator('meta[property="og:image"][content*="share.png"]')
        .count(),
      1,
    );
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
      "No horizontal overflow",
    );
    assert.equal(await p.locator("iframe").count(), 0);
    assert.equal(
      requests.some((u) => u.endsWith(".glb")),
      false,
    );
    await p.locator(".hero").scrollIntoViewIfNeeded();
    await p.screenshot({ path: `artifacts/home-${width}.png` });
    await p.locator("#explore").scrollIntoViewIfNeeded();
    await p.screenshot({ path: `artifacts/explore-${width}.png` });
    const axe = await new AxeBuilder({ page: p })
      .include("#explore")
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    assert.deepEqual(
      axe.violations.map((v) => v.id),
      [],
      "Explore accessibility",
    );
    if (width === 1440 || width === 390) {
      await p.locator("#launch-explorer").click();
      await p.locator("iframe").scrollIntoViewIfNeeded();
      const f = p.frameLocator("iframe");
      await f.locator("#canvas-stage[data-ready=true]").waitFor();
      await f.locator(".dock-chip").nth(2).click();
      await f.locator("#video-theater:not([hidden])").waitFor({
        timeout: motionTimeoutMs,
      });
      assert.ok(
        !/unavailable|不可达/.test(await f.locator("#hud-phase").innerText()),
      );
      assert.ok(
        Number(
          await f.locator("#canvas-stage").getAttribute("data-ik-residual"),
        ) < 0.01,
      );
      await p.screenshot({ path: `artifacts/interactive-${width}.png` });
      await f.locator("#theater-close").click();
      assert.equal(await f.locator("video").evaluate((v) => v.paused), true);
      await f.locator("#reset-scene").click();
      await f.locator(".dock-chip").nth(0).click();
      await f.locator(".dock-chip").nth(10).click();
      await f
        .locator("#theater-title")
        .filter({
          hasText: "Pack Backpack",
        })
        .waitFor({ timeout: motionTimeoutMs });
      const phase = await f.locator("#hud-phase").innerText();
      assert.ok(!/unavailable|不可达/.test(phase));
      await p.locator("#close-explorer").click();
      assert.equal(await p.locator("iframe").count(), 0);
    }
    results.push({
      width,
      lang,
      overflow: false,
      lazyScene: true,
      axeViolations: axe.violations.length,
    });
    await p.close();
  }
  for (const width of [1440, 768, 390, 320]) {
    const context = await browser.newContext({
      viewport: { width, height: 844 },
    });
    const page = await context.newPage();
    const figureRequests = [];
    const unexpectedFigureActions = [];
    page.on("request", (request) => figureRequests.push(request.url()));
    page.on("popup", () => unexpectedFigureActions.push("new tab"));
    page.on("download", () => unexpectedFigureActions.push("download"));
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`${base}?lang=en`);
    const sectionIds = ["research", "architecture", "learning", "results"];
    const positions = await page.evaluate(
      (ids) =>
        ids.map((id) => {
          const section = document.getElementById(id);
          return section && scrollY + section.getBoundingClientRect().top;
        }),
      sectionIds,
    );
    assert.ok(
      positions.every((position) => typeof position === "number"),
      "All stacked sections exist",
    );
    assert.ok(
      positions.every(
        (position, index) => index === 0 || position > positions[index - 1],
      ),
      "Overview, Architecture, Loop, and Results are vertically ordered",
    );
    assert.equal(await page.locator("[data-deck]").count(), 0);
    for (const [id, number] of [
      ["research", 1],
      ["architecture", 2],
      ["learning", 3],
    ]) {
      const section = page.locator(`#${id}.figure-slide-section`);
      const figure = section.locator(`.ev-wrap[data-figure-slide="${number}"]`);
      assert.equal(await figure.count(), 1, `${id} figure exists`);
      assert.equal(await figure.locator("h2").count(), 1);
      assert.equal(await figure.locator("img[data-figure-image]").count(), 1);
      await section.scrollIntoViewIfNeeded();
      assert.equal(await section.isVisible(), true);
      assert.equal(
        await figure.locator("h2").isVisible(),
        true,
        `${id} heading is visible`,
      );
      await page.waitForFunction(
        (sectionId) => {
          const image = document.querySelector(
            `#${sectionId} img[data-figure-image]`,
          );
          return image?.complete && image.naturalWidth > 0;
        },
        id,
        { timeout: 10000 },
      );
      assert.equal(
        await figure.locator("[data-figure-play], [data-figure-seek]").count(),
        id === "learning" ? 2 : 0,
      );
      if (width === 1440)
        await page.screenshot({ path: `artifacts/figure-${id}.png` });
    }
    assert.equal(
      await page
        .locator(
          "#architecture .fig-layers-host, #architecture .fig-overview-host",
        )
        .count(),
      0,
      "Architecture stays static",
    );
    if (width === 1440 || width === 390) {
      const dialog = page.locator("[data-figure-dialog]");
      const fullImage = dialog.locator("[data-figure-full-image]");
      const initialUrl = page.url();
      for (const [id, number, title] of [
        ["research", 1, "Research overview"],
        ["architecture", 2, "Robot and cloud system architecture"],
        ["learning", 3, "Control and learning loop"],
      ]) {
        const trigger = page.locator(
          id === "learning"
            ? `#${id} [data-figure-expand]`
            : `#${id} .figure-slide-full`,
        );
        await trigger.scrollIntoViewIfNeeded();
        if (id === "learning")
          await page.waitForFunction(
            () =>
              !document.querySelector("#learning [data-figure-expand]")
                .disabled,
          );
        const beforeScroll = await page.evaluate(() => scrollY);
        await trigger.click();
        assert.equal(await dialog.evaluate((node) => node.open), true);
        assert.equal(
          await dialog.locator("[data-figure-dialog-title]").innerText(),
          title,
        );
        assert.match(
          await fullImage.getAttribute("src"),
          new RegExp(`figure-${number}\\.webp$`),
        );
        await page.waitForFunction(() => {
          const image = document.querySelector("[data-figure-full-image]");
          return image?.complete && image.naturalWidth > 0;
        });
        await dialog.locator("[data-figure-zoom-in]").click();
        assert.equal(
          await dialog.locator("[data-figure-zoom-value]").innerText(),
          "150%",
        );
        await dialog.locator("[data-figure-zoom-out]").click();
        assert.equal(
          await dialog.locator("[data-figure-zoom-value]").innerText(),
          "100%",
        );
        if (number === 2) await dialog.locator("[data-figure-close]").click();
        else await page.keyboard.press("Escape");
        assert.equal(await dialog.evaluate((node) => node.open), false);
        assert.equal(
          await trigger.evaluate((node) => document.activeElement === node),
          true,
        );
        assert.ok(
          Math.abs((await page.evaluate(() => scrollY)) - beforeScroll) <= 1,
        );
        assert.equal(page.url(), initialUrl);
      }
      assert.deepEqual(unexpectedFigureActions, [], "Figures stay in the page");
    }
    await page.locator("#research").scrollIntoViewIfNeeded();
    await page.waitForFunction(
      () =>
        document.querySelectorAll("#research .fig-overview-bar").length === 3,
      null,
      { timeout: 10000 },
    );
    assert.equal(
      await page.locator("#research .fig-overview-layer").count(),
      10,
    );
    await page.waitForFunction(() =>
      [...document.querySelectorAll("#research .fig-overview-bar")].every(
        (bar) => bar.style.transform === "scaleY(1)",
      ),
    );
    assert.equal(
      await page
        .locator("#research .fig-overview-layer:not(.fig-overview-bar)")
        .evaluateAll((layers) =>
          layers.every(
            (layer) => getComputedStyle(layer).animationName === "none",
          ),
        ),
      true,
      "Only the three Overview result bars animate",
    );
    await page.locator("#learning").scrollIntoViewIfNeeded();
    const loop = page.locator('#learning .ev-wrap[data-figure-slide="3"]');
    const seek = loop.locator("[data-figure-seek]");
    const play = loop.locator("[data-figure-play]");
    await page.waitForFunction(
      () => document.querySelectorAll("#learning .fig-layer").length === 17,
      null,
      { timeout: 10000 },
    );
    await page.waitForFunction(
      () => document.querySelector("#learning [data-figure-seek]")?.value > 0,
      null,
      { timeout: 8000 },
    );
    await play.click();
    const pausedAt = Number(await seek.inputValue());
    await page.waitForTimeout(300);
    assert.equal(
      Number(await seek.inputValue()),
      pausedAt,
      "Loop pause holds progress",
    );
    await seek.fill("500");
    assert.equal(Number(await seek.inputValue()), 500, "Loop seek works");
    await play.click();
    await page.waitForFunction(
      () =>
        Number(document.querySelector("#learning [data-figure-seek]")?.value) >
        500,
      null,
      { timeout: 5000 },
    );
    await page.locator("#results").scrollIntoViewIfNeeded();
    await page.evaluate(() => {
      const bottom = document
        .querySelector("#learning .figure-player")
        .getBoundingClientRect().bottom;
      if (bottom > 0) window.scrollBy(0, bottom + 32);
    });
    await page.waitForFunction(
      () =>
        document
          .querySelector("#learning .figure-player")
          .getBoundingClientRect().bottom <= 0,
    );
    const offscreenProgress = await seek.inputValue();
    await page.waitForTimeout(250);
    assert.equal(
      await seek.inputValue(),
      offscreenProgress,
      "Loop stops offscreen",
    );
    assert.equal(await page.locator("#results").isVisible(), true);
    assert.equal(await page.locator("section#workflow").count(), 1);
    assert.equal(
      figureRequests.some((url) => url.endsWith(".glb")),
      false,
      "Reading figures does not load the 3D explorer",
    );
    await page.goto(`${base}?lang=en#architecture`);
    await page.waitForFunction(
      () =>
        Math.abs(
          document.querySelector("#architecture").getBoundingClientRect().top,
        ) < innerHeight,
    );
    assert.equal(await page.locator(".hero-actions a").count(), 1);
    assert.equal(
      await page.locator(".hero-actions a").getAttribute("href"),
      "https://arxiv.org/pdf/2612.29272",
    );
    await context.close();
  }
  for (const mode of ["reduce", "save-data"]) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: mode === "reduce" ? "reduce" : "no-preference",
    });
    const homePage = await context.newPage();
    if (mode === "save-data")
      await homePage.addInitScript(() =>
        Object.defineProperty(navigator, "connection", {
          configurable: true,
          value: { saveData: true },
        }),
      );
    const homeRequests = [];
    homePage.on("request", (r) => homeRequests.push(r.url()));
    homePage.on("pageerror", (e) => errors.push(e.message));
    await homePage.goto(`${base}?lang=en`);
    await homePage.waitForTimeout(1600);
    assert.equal(
      homeRequests.some((url) => /\.mp4(?:[?#]|$)/.test(url)),
      false,
      `${mode}: poster only until user opt-in`,
    );
    assert.equal(
      await homePage.locator("#hero-wall-video").evaluate((v) => v.paused),
      true,
    );
    await homePage.locator("#hero-motion-toggle").click();
    await homePage.waitForFunction(
      () => {
        const v = document.querySelector("#hero-wall-video");
        return !v.paused && v.currentTime > 0;
      },
      null,
      { timeout: 5000 },
    );
    assert.ok(
      homeRequests.some((url) =>
        /\/assets\/media\/hero\/wall\.mp4(?:[?#]|$)/.test(url),
      ),
      `${mode}: explicit opt-in loads the hero wall`,
    );
    if (mode === "reduce") {
      await homePage.locator("#research").scrollIntoViewIfNeeded();
      assert.equal(
        await homePage.locator("#research .fig-overview-host").count(),
        0,
      );
      await homePage.locator("#learning").scrollIntoViewIfNeeded();
      await homePage.waitForFunction(
        () =>
          document.querySelector("#learning .ev-wrap")?.dataset.imageState ===
          "ready",
      );
      assert.equal(
        await homePage
          .locator("#learning .ev-wrap")
          .getAttribute("data-playing"),
        "false",
      );
      const loopSeek = homePage.locator("#learning [data-figure-seek]");
      const reducedProgress = await loopSeek.inputValue();
      await homePage.waitForTimeout(250);
      assert.equal(await loopSeek.inputValue(), reducedProgress);
      await homePage.locator("#learning [data-figure-play]").click();
      await homePage.waitForFunction(
        () =>
          Number(
            document.querySelector("#learning [data-figure-seek]")?.value,
          ) > 920,
        null,
        { timeout: 5000 },
      );
    }
    await context.close();
  }
  const fallbackContext = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
  });
  const p = await fallbackContext.newPage();
  const requests = [];
  p.on("request", (r) => requests.push(r.url()));
  await p.goto(`${base}playground/?lang=en&mode=video`);
  await p.getByRole("button", { name: "Bag Objects", exact: true }).click();
  assert.equal(await p.locator("canvas").count(), 0);
  assert.equal(
    requests.some((u) => u.endsWith(".glb")),
    false,
  );
  assert.match(await p.locator("video").getAttribute("src"), /bag-objects/);
  await p.screenshot({ path: "artifacts/video-only.png" });
  const a = await new AxeBuilder({ page: p })
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  assert.deepEqual(
    a.violations.map((v) => v.id),
    [],
    "Video fallback accessibility",
  );
  await p.close();
  const q = await browser.newPage();
  q.on("pageerror", (e) => errors.push(e.message));
  await q.route("**/dos_w1.glb", (r) => r.abort());
  await q.goto(`${base}playground/?lang=en`);
  await q.locator("#hud-phase").filter({ hasText: "3D unavailable" }).waitFor();
  await q.locator(".dock-chip").nth(1).click();
  await q.locator("#video-theater:not([hidden])").waitFor();
  await q.close();
  const noGL = await browser.newPage();
  await noGL.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      return /^webgl/.test(kind) ? null : original.call(this, kind, ...args);
    };
  });
  await noGL.goto(`${base}playground/?lang=en`);
  await noGL
    .getByRole("heading", { name: "Recorded task demonstrations" })
    .waitFor();
  await noGL.getByRole("button", { name: "Store Pens", exact: true }).click();
  assert.match(await noGL.locator("video").getAttribute("src"), /pen-handover/);
  await noGL.close();
  const posePage = await browser.newPage();
  await posePage.goto(`${base}playground/?lang=en&debug=1`);
  await posePage.locator("#canvas-stage[data-ready=true]").waitFor();
  const poses = await posePage.evaluate(() => {
    const d = window.arkDebug,
      V = d.THREE.Vector3;
    return d.TASKS.map((t) => {
      let q = d.arms[t.arm].qReady;
      const errors = [];
      for (const target of [
        t.home.clone().add(new V(0, 0.16, 0)),
        t.home,
        t.home.clone().add(new V(0, 0.19, 0)),
        new V(0, 0.718, 0.72),
        new V(0, 0.528, 0.72),
      ]) {
        q = d.solveArmIK(t.arm, target, q);
        errors.push(
          Number(document.querySelector("#canvas-stage").dataset.ikResidual),
        );
      }
      return { clip: t.id, endpointErrors: errors };
    });
  });
  assert.ok(poses.every((p) => p.endpointErrors.every((e) => e < 0.01)));
  writeFileSync("artifacts/ik-endpoints.json", JSON.stringify(poses, null, 2));
  await posePage.close();
  assert.deepEqual(errors, []);
  writeFileSync(
    "artifacts/interactive-validation.json",
    JSON.stringify(
      {
        at: new Date().toISOString(),
        results,
        errors,
        fallback: true,
        modelFailureFallback: true,
      },
      null,
      2,
    ),
  );
  console.log(JSON.stringify({ results, errors, fallback: true }, null, 2));
} finally {
  await browser?.close();
  server.kill();
}
