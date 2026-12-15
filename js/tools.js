"use strict";
(() => {
  const form = document.querySelector("#cost-model"),
    out = document.querySelector("#model-results"),
    error = document.querySelector("#model-error"),
    exportButton = document.querySelector("#export-model");
  const money = (n) =>
    n.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
  let rows = [];
  function update() {
    if (!form.checkValidity()) {
      error.textContent = "Enter valid values within the allowed ranges.";
      out.replaceChildren();
      exportButton.disabled = true;
      return;
    }
    error.textContent = "";
    exportButton.disabled = false;
    const v = (id) => Number(document.getElementById(id).value),
      u = v("users"),
      fte = v("salary") * (1 + v("burden") / 100);
    rows = [
      ["Fully outsourced", u * v("msp") * 12, 0, 0, 0],
      ["Co-managed", u * v("co") * 12, v("hybrid") * fte, 0, 0],
      ["In-house", 0, v("internal") * fte, u * v("license") * 12, v("tools")],
    ].map((r) => [...r, r.slice(1).reduce((a, b) => a + b, 0)]);
    const max = Math.max(1, ...rows.map((r) => r[5]));
    out.innerHTML = rows
      .map(
        (r) =>
          `<article><h3>${r[0]}</h3><strong>${money(r[5])}/year</strong><meter min="0" max="${max}" value="${r[5]}"></meter><p>${money(r[5] / 12)}/month · ${money(r[5] / u / 12)}/employee/month</p><p>Five years: ${money(r[5] * 5)}</p><p>MSP: ${money(r[1])} · Staffing: ${money(r[2])} · Licensing: ${money(r[3])} · Tools: ${money(r[4])}</p></article>`,
      )
      .join("");
    const min = Math.min(...rows.map((r) => r[5]));
    out.innerHTML += `<p>Annual cost per FTE: ${money(fte)}. Lowest modeled cost: ${rows
      .filter((r) => r[5] === min)
      .map((r) => r[0])
      .join(" / ")} (${money(min)}).</p>`;
    const diff = (v("msp") - v("co")) * 12;
    out.innerHTML += `<p>Outsourced vs. co-managed break-even: ${diff > 0 ? Math.ceil((v("hybrid") * fte) / diff).toLocaleString() + " employees (fixed staffing)" : "No positive crossover under these rates."}</p>`;
  }
  form.addEventListener("input", update);
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("reset", () => setTimeout(update, 0));
  exportButton.addEventListener("click", () => {
    const csv = [
      "Model,Annual MSP,Annual staffing,Annual licensing,Annual tools,Annual total,Monthly total,Five-year total",
      ...rows.map((r) => [...r, r[5] / 12, r[5] * 5].join(",")),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "it-operating-model.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  update();
})();
