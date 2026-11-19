/* Gold savings scheme: fill terms from config + savings calculator */
(function () {
  "use strict";
  const { t, inr } = RB;
  const C = window.SITE.scheme;

  const amt = document.getElementById("amt");
  const range = document.getElementById("amt-range");
  [amt, range].forEach((el) => { el.min = C.minMonthly; el.max = C.maxMonthly; el.value = C.defaultMonthly; });

  function fillTerms() {
    document.querySelectorAll('[data-scheme="months"]').forEach((el) => (el.textContent = C.months));
    document.querySelectorAll('[data-scheme="min"]').forEach((el) => (el.textContent = inr(C.minMonthly)));
  }

  document.getElementById("presets").innerHTML = [2000, 5000, 10000, 25000]
    .filter((v) => v >= C.minMonthly && v <= C.maxMonthly)
    .map((v) => `<button type="button" data-v="${v}">${inr(v)}</button>`).join("");
  document.getElementById("presets").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    amt.value = range.value = b.dataset.v; calc();
  });

  function calc() {
    const m = Math.min(Math.max(Number(amt.value) || 0, 0), C.maxMonthly);
    const paid = m * C.months;
    const bonus = m * C.bonusInstalments;
    const total = paid + bonus;
    document.getElementById("o-months").textContent = `${C.months} × ${inr(m)}`;
    document.getElementById("o-paid").textContent = inr(paid);
    document.getElementById("o-bonus").textContent = "+ " + inr(bonus);
    document.getElementById("o-total").textContent = inr(total);
    const r = RB.rates;
    document.getElementById("o-grams").textContent = r
      ? `≈ ${(total / r.gold22).toFixed(1)} g ${t("gs.c.grams", "of 22K gold at today's indicative rate, before making charges and GST.")}`
      : "";
    if (m < C.minMonthly) document.getElementById("o-grams").textContent = `${t("gs.c.min", "Minimum monthly instalment is")} ${inr(C.minMonthly)}.`;
  }

  amt.addEventListener("input", () => { range.value = amt.value; calc(); });
  range.addEventListener("input", () => { amt.value = range.value; calc(); });

  fillTerms();
  calc();
  document.addEventListener("rb:rates", calc);
  document.addEventListener("rb:lang", () => { fillTerms(); calc(); });
})();
