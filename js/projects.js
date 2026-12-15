"use strict";
(() => {
  const filters = document.querySelector(".filter-row");
  const cards = [...document.querySelectorAll(".project-card")];
  const status = document.querySelector(".filter-status");
  if (!filters) return;
  filters.hidden = false;
  function filter(category, reveal = true) {
    filters
      .querySelectorAll("button")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.filter === category)),
      );
    let count = 0;
    cards.forEach((card) => {
      card.hidden =
        category !== "All Projects" && card.dataset.category !== category;
      if (!card.hidden) {
        count++;
        if (reveal) card.classList.add("revealed");
      }
    });
    status.textContent = `Showing ${count} of ${cards.length} projects`;
  }
  const distribution = document.querySelector("#project-distribution");
  if (distribution) {
    const categories = [...new Set(cards.map((c) => c.dataset.category))];
    document.querySelector("#project-total").textContent = cards.length;
    document.querySelector("#domain-total").textContent = categories.length;
    categories.forEach((category) => {
      const n = cards.filter((c) => c.dataset.category === category).length;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "distribution-row";
      b.textContent = category + " · " + n + " of " + cards.length;
      const bar = document.createElement("span");
      bar.style.width = (n / cards.length) * 100 + "%";
      b.append(bar);
      b.addEventListener("click", () => {
        filter(category);
        filters.scrollIntoView({ block: "start" });
      });
      distribution.append(b);
    });
  }
  filters.addEventListener("click", (event) => {
    const b = event.target.closest("button[data-filter]");
    if (b) filter(b.dataset.filter);
  });
  filter("All Projects", false);
  cards.forEach((card) => {
    const detail = card.querySelector("details");
    detail.addEventListener("toggle", () => {
      const chart = detail.querySelector(".project-chart");
      if (chart && detail.open) {
        chart.classList.remove("chart-animate");
        requestAnimationFrame(() => chart.classList.add("chart-animate"));
      }
    });
  });
  function openHash() {
    const id = location.hash.slice(1);
    const card = cards.find((c) => c.id === id);
    if (card) {
      filter("All Projects");
      card.querySelector("details").open = true;
      card.scrollIntoView({ block: "start" });
    }
  }
  addEventListener("hashchange", openHash);
  openHash();
})();
