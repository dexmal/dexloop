"use strict";
(() => {
  const trade = document.querySelector(".ev-trade");
  if (trade) {
    const names = [
        "5 rollout / 11 learner GPUs",
        "4 rollout / 12 learner GPUs",
        "2 rollout / 14 learner GPUs",
        "1 rollout / 15 learner GPUs",
      ],
      namesZh = [
        "5 张推理卡，11 张训练卡",
        "4 张推理卡，12 张训练卡",
        "2 张推理卡，14 张训练卡",
        "1 张推理卡，15 张训练卡",
      ],
      through = ["97.06", "105.98", "122.82", "131.95"],
      lat = ["229", "290", "905", "1,807"],
      buttons = [...trade.querySelectorAll("[data-ev-layout]")];
    let selected = 0;
    const renderName = () => {
      trade.querySelector("[data-ev-name]").textContent = (
        document.documentElement.lang.startsWith("zh") ? namesZh : names
      )[selected];
    };
    renderName();
    buttons.forEach((b, i) =>
      b.addEventListener("click", () => {
        selected = i;
        buttons.forEach((x, j) =>
          x.setAttribute("aria-pressed", String(i === j)),
        );
        renderName();
        trade.querySelector("[data-ev-through]").textContent = through[i];
        trade.querySelector("[data-ev-latency]").textContent = lat[i];
      }),
    );
    new MutationObserver(renderName).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
  }
})();
