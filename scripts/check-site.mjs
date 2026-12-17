import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../site",
);
const htmlFiles = readdirSync(root).filter((file) => file.endsWith(".html"));
const pages = new Map(
  htmlFiles.map((file) => [file, readFileSync(path.join(root, file), "utf8")]),
);
const ids = new Map(
  [...pages].map(([file, html]) => [
    file,
    [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
  ]),
);

// Read the literal dictionaries without executing any DOM code.
const script = readFileSync(path.join(root, "assets/site.js"), "utf8");
const dictionary = script.slice(
  script.indexOf("const en ="),
  script.indexOf("const translations"),
);
const translations = vm.runInNewContext(`${dictionary}\n({ en, zh });`);
for (const language of ["en", "zh"])
  for (const key of ["ev.la", "ev.ta"])
    assert.ok(
      typeof translations[language][key] === "string" &&
        translations[language][key].trim(),
      `Missing effective ${language} translation: ${key}`,
    );
assert.deepEqual(
  Object.keys(translations.en).sort(),
  Object.keys(translations.zh).sort(),
  "Translation key sets differ",
);
const snapshot = JSON.parse(
  readFileSync(path.join(root, "../docs/source-snapshot.json"), "utf8"),
);
const home = pages.get("index.html");
assert.match(
  home,
  /<a\b[^>]*data-i18n="hero\.report"[^>]*href="https:\/\/arxiv\.org\/pdf\/2612\.29272"|<a\b[^>]*href="https:\/\/arxiv\.org\/pdf\/2612\.29272"[^>]*data-i18n="hero\.report"/s,
  "The report button must link to the arXiv PDF",
);
assert.equal(
  [...home.matchAll(/href="https:\/\/arxiv\.org\/pdf\/2612\.29272"/g)].length,
  1,
  "The homepage should have one report PDF link",
);
assert.ok(
  !/href="[^"]*\.csv(?:[?#][^"]*)?"/i.test(home),
  "Raw CSV downloads should not appear in the homepage",
);
const pdf = readFileSync(path.join(root, "assets/DexLoop.pdf"));
assert.equal(
  createHash("sha256").update(pdf).digest("hex"),
  snapshot.source_files["DexLoop.pdf"],
  "Published PDF differs from source snapshot",
);
for (const id of [
  "research",
  "architecture",
  "learning",
  "workflow",
  "results",
  "generalization",
  "scaling",
  "explore",
])
  assert.ok(
    ids.get("index.html").includes(id),
    `Missing article section ${id}`,
  );
const figureSections = [
  ["research", "1"],
  ["architecture", "2"],
  ["learning", "3"],
];
let previousFigurePosition = home.indexOf('class="hero');
assert.ok(previousFigurePosition >= 0, "Hero must precede the figures");
for (const [sectionId, figureNumber] of figureSections) {
  const sectionStart = home.search(
    new RegExp(`<section\\b[^>]*\\bid="${sectionId}"`),
  );
  assert.ok(
    sectionStart > previousFigurePosition,
    `${sectionId} must follow the preceding section`,
  );
  const sectionEnd = home.indexOf("</section>", sectionStart);
  assert.ok(sectionEnd > sectionStart, `${sectionId} section must close`);
  const section = home.slice(sectionStart, sectionEnd);
  assert.match(section, /class="[^"]*figure-slide-section/);
  assert.match(
    section,
    new RegExp(
      `<div\\b[^>]*class="[^"]*ev-wrap[^\"]*"[^>]*data-figure-slide="${figureNumber}"`,
    ),
  );
  assert.match(section, /<h2\b[^>]*>[\s\S]*?<\/h2>/);
  assert.match(section, /<img\b[^>]*data-figure-image\b/);
  assert.equal(
    /class="[^"]*\bfigure-player(?:\s|")/.test(section),
    sectionId === "learning",
    `${sectionId}: only the Loop should be a figure player`,
  );
  assert.equal(
    /data-figure-(?:play|seek|expand)\b/.test(section),
    sectionId === "learning",
    `${sectionId}: only the Loop should have playback controls`,
  );
  previousFigurePosition = sectionStart;
}
assert.ok(
  home.indexOf('id="results"') > previousFigurePosition,
  "Results must follow the Loop",
);
assert.doesNotMatch(home, /data-deck(?:-slide|-go|-next|-prev|-track)?\b/);
assert.ok(
  !home.includes('id="resources"') && !home.includes('href="#resources"'),
);
assert.equal([...home.matchAll(/class="wf-task-card"/g)].length, 2);
assert.match(home, /id="wf-chart-view"/);
assert.match(home, /id="wf-table-view"/);
assert.match(home, /data-wf-view="chart"/);
assert.match(home, /data-wf-view="table"/);
assert.equal(
  [
    ...home.matchAll(
      /<button\b[^>]*class="result-bar[^>]*data-select-task="\d+"/g,
    ),
  ].length,
  16,
  "Results chart must expose 16 clickable task bars",
);
assert.equal(
  [...home.matchAll(/class="result-bar-value">\d+%<\/span>/g)].length,
  16,
);
assert.match(home, /id="featured-video"/);
assert.match(home, /id="featured-still"/);
assert.match(home, /id="featured-score"/);
const resultBars = [
  ...home.matchAll(/<button\b[^>]*class="result-bar[^>]*>[\s\S]*?<\/button>/g),
];
for (const [index, task] of snapshot.tasks.entries()) {
  const bar = resultBars.find(([markup]) =>
    markup.includes(`data-select-task="${index}"`),
  );
  assert.ok(bar, `Missing chart bar for ${task.name}`);
  assert.ok(
    bar[0].includes(`class="result-bar-value">${task.success_percent}%<`),
    `Wrong chart rate for ${task.name}`,
  );
}
assert.ok(
  !/\bXX\b|TR-XXX|(?:d-)?ark\.github\.io/i.test(home),
  "Paper placeholders must not be published",
);

let checkedLinks = 0;
for (const [filename, html] of pages) {
  assert.equal(
    new Set(ids.get(filename)).size,
    ids.get(filename).length,
    `${filename}: duplicate IDs`,
  );
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<meta\b[^>]*name="viewport"/);
  assert.ok(
    !/quickstart|pip install|--is-dummy|guide\.html/i.test(html),
    `${filename}: public article must not contain the removed quickstart`,
  );
  for (const [, key] of html.matchAll(/data-i18n(?:-alt|-aria)?="([^"]+)"/g)) {
    for (const language of ["en", "zh"])
      assert.ok(
        typeof translations[language][key] === "string" &&
          translations[language][key].trim().length > 0,
        `${filename}: missing or empty ${language} translation: ${key}`,
      );
  }
  for (const [, attribute, value] of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
    if (
      filename === "index.html" &&
      attribute === "href" &&
      value === "https://arxiv.org/pdf/2612.29272"
    ) {
      checkedLinks += 1;
      continue;
    }
    assert.ok(
      !/^https?:\/\//i.test(value),
      `${filename}: external link/URL forbidden: ${value}`,
    );
    assert.ok(
      !value.startsWith("/"),
      `${filename}: ${attribute} must work under a Pages project subpath: ${value}`,
    );
    const url = new URL(value, `https://example.github.io/ark/${filename}`);
    assert.equal(
      url.origin,
      "https://example.github.io",
      `${filename}: unexpected external dependency`,
    );
    assert.ok(
      url.pathname.startsWith("/ark/"),
      `${filename}: link escaped the project prefix`,
    );
    const targetName =
      decodeURIComponent(url.pathname.slice("/ark/".length)) || "index.html";
    const target = path.join(root, targetName);
    assert.ok(existsSync(target), `${filename}: missing link target ${value}`);
    if (targetName.endsWith(".pdf") && url.hash) {
      const page = Number(url.hash.match(/^#page=(\d+)$/)?.[1]);
      assert.ok(
        Number.isInteger(page) && page >= 1 && page <= 23,
        `${filename}: invalid report page ${value}`,
      );
    }
    if (url.hash && !targetName.endsWith(".pdf"))
      assert.ok(
        ids.get(targetName)?.includes(decodeURIComponent(url.hash.slice(1))),
        `${filename}: missing anchor ${value}`,
      );
    checkedLinks += 1;
  }
  assert.ok(
    !/https?:\/\//i.test(
      filename === "index.html"
        ? html.replace('href="https://arxiv.org/pdf/2612.29272"', "")
        : html,
    ),
    `${filename}: external URLs are forbidden in published HTML`,
  );
  assert.ok(
    !/10\.\d+\.\d+\.\d+|\/Users\/|PRIVATE KEY|api[_-]?key\s*[:=]/i.test(
      html,
    ),
    `${filename}: private operational content`,
  );
}
console.log(
  `PASS: ${pages.size} pages; ${checkedLinks} links/assets/anchors; ${Object.keys(translations.en).length} bilingual keys; Pages subpath compatibility.`,
);

// Public downloads must remain complete and tied to the exact report version.
const dataRoot = path.join(root, "assets/data");
const parseCsv = (name) => {
  const rows = readFileSync(path.join(dataRoot, `${name}.csv`), "utf8")
    .trimEnd()
    .split("\n")
    .map((line) =>
      [...line.matchAll(/"((?:[^"]|"")*)"(?:,|$)/g)].map((m) =>
        m[1].replaceAll('""', '"'),
      ),
    );
  const [headers, ...values] = rows;
  assert.ok(headers.length > 5, `${name}: missing column definitions`);
  assert.ok(
    values.every((row) => row.length === headers.length),
    `${name}: malformed CSV`,
  );
  const records = values.map((row) =>
    Object.fromEntries(headers.map((header, index) => [header, row[index]])),
  );
  for (const record of records) {
    assert.equal(record.report_date, snapshot.report_date);
    assert.equal(record.pdf_sha256, snapshot.source_files["DexLoop.pdf"]);
  }
  return records;
};
const t3 = parseCsv("table-3");
assert.equal(t3.length, 16);
for (const [index, task] of snapshot.tasks.entries()) {
  assert.equal(t3[index].task, task.name);
  assert.equal(Number(t3[index].successes), task.success_percent / 5);
  assert.equal(Number(t3[index].post_training_hours), task.post_training_hours);
  assert.equal(t3[index].policy_scope, "separate policy per task");
}
const t4 = parseCsv("table-4");
assert.equal(t4.length, 9);
for (const task of snapshot.workflow_comparison.tasks) {
  const rows = t4.filter((row) => row.task === task.name);
  assert.equal(rows.length, 3);
  for (const [workflow, prefix, collection] of [
    ["Offline SFT", "offline_sft", 4],
    ["Iterative SFT + HG-DAgger", "hg_dagger", 8],
    ["Full DexLoop", "full_d_ark", 4],
  ]) {
    const row = rows.find((entry) => entry.workflow === workflow);
    assert.equal(Number(row.collection_hours), collection);
    assert.equal(Number(row.final_successes), task[`${prefix}_sr`] / 5);
    assert.equal(Number(row.total_turnaround_hours), task[`${prefix}_hours`]);
  }
}
const t5 = parseCsv("table-5");
assert.equal(t5.length, 8);
for (const task of snapshot.generalization_and_continual.four_task_dm05_transfer
  .tasks) {
  const rows = t5.filter((row) => row.task === task.name);
  assert.equal(rows.length, 2);
  assert.equal(Number(rows[0].success_percent), task.in_place);
  assert.equal(Number(rows[1].success_percent), task.cross_robot);
  assert.equal(Number(rows[1].delta_percentage_points), task.delta_pp);
}
const t6 = parseCsv("table-6");
assert.equal(t6.length, 12);
for (const task of snapshot.generalization_and_continual.four_to_eight_expansion
  .original_tasks) {
  const rows = t6.filter((row) => row.task === task.name);
  assert.equal(rows.length, 2);
  assert.equal(Number(rows[0].success_percent), task.before);
  assert.equal(Number(rows[1].success_percent), task.after);
}
for (const task of snapshot.generalization_and_continual.four_to_eight_expansion
  .added_tasks) {
  const row = t6.find((entry) => entry.task === task.name);
  assert.ok(row);
  assert.equal(Number(row.success_percent), task.after);
}
const t7 = parseCsv("table-7");
assert.equal(t7.length, 4);
for (const [index, row] of t7.entries()) {
  const source = snapshot.scalability.h200_16gpu_mbs32[index];
  assert.equal(`${row.inference_gpus} / ${row.training_gpus}`, source.layout);
  assert.equal(
    Number(row.training_throughput_samples_per_second),
    source.throughput,
  );
  assert.equal(
    Number(row.median_client_end_to_end_seconds),
    source.client_e2e_s,
  );
}
assert.match(
  readFileSync(path.join(dataRoot, "DexLoop.bib"), "utf8"),
  /DexLoop/,
);
const share = readFileSync(path.join(root, "assets/share.png"));
assert.equal(share.readUInt32BE(16), 1200, "Share image width");
assert.equal(share.readUInt32BE(20), 630, "Share image height");

const heroVideo = readFileSync(path.join(root, "assets/media/hero/wall.mp4"));
const heroPoster = readFileSync(path.join(root, "assets/media/hero/wall.webp"));
assert.ok(
  heroVideo.length > 1024 && heroVideo.toString("ascii", 4, 8) === "ftyp",
  "Hero wall is an MP4",
);
assert.ok(
  heroPoster.length > 1024 && heroPoster.toString("ascii", 8, 12) === "WEBP",
  "Hero wall poster is a WebP",
);
assert.ok(
  home.includes("./assets/media/hero/wall.mp4"),
  "Missing hero wall video",
);
assert.ok(
  home.includes("./assets/media/hero/wall.webp"),
  "Missing hero wall poster",
);

for (const name of ["brush", "hat", "bottle"]) {
  const media = path.join(root, "assets/media/cases", name);
  const mp4 = readFileSync(`${media}.mp4`);
  const poster = readFileSync(`${media}.jpg`);
  assert.ok(
    mp4.length > 1024 && mp4.toString("ascii", 4, 8) === "ftyp",
    `${name}: invalid MP4`,
  );
  assert.ok(
    poster.length > 1024 && poster[0] === 0xff && poster[1] === 0xd8,
    `${name}: invalid JPG poster`,
  );
  assert.ok(
    home.includes(`./assets/media/cases/${name}.mp4`),
    `${name}: missing page video`,
  );
  assert.ok(
    home.includes(`./assets/media/cases/${name}.jpg`),
    `${name}: missing page poster`,
  );
}
