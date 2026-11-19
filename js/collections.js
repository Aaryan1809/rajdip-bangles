/* Collections page: category chips, metal / purity filters, sort, URL sync */
(function () {
  "use strict";
  const { t, pick, esc } = RB;

  const params = new URLSearchParams(location.search);
  const state = {
    cat: params.get("cat") || "all",
    metal: params.get("metal") || "all",
    purity: params.get("purity") || "all",
    sort: params.get("sort") || "featured",
  };

  const $ = (id) => document.getElementById(id);
  const PURITY_ORDER = ["24K", "22K", "18K", "14K", "999 Silver", "925 Silver", "Pt 950"];

  function options() {
    const metals = [...new Set(PRODUCTS.map((p) => p.metal))];
    $("f-metal").innerHTML =
      `<option value="all">${t("f.allMetals", "All metals")}</option>` +
      metals.map((m) => `<option value="${m}">${RB.metalName(m)}</option>`).join("");

    const purities = PURITY_ORDER.filter((pu) => PRODUCTS.some((p) => p.purity === pu));
    $("f-purity").innerHTML =
      `<option value="all">${t("f.allPurity", "All purities")}</option>` +
      purities.map((pu) => `<option value="${esc(pu)}">${esc(pu.replace("Silver", RB.metalName("silver")))}</option>`).join("");

    $("f-sort").innerHTML = [
      ["featured", t("f.featured", "Featured")],
      ["new", t("f.new", "Newest first")],
      ["light", t("f.light", "Weight: light → heavy")],
      ["heavy", t("f.heavy", "Weight: heavy → light")],
    ].map(([v, l]) => `<option value="${v}">${l}</option>`).join("");

    $("f-metal").value = state.metal;
    $("f-purity").value = state.purity;
    $("f-sort").value = state.sort;
  }

  function chips() {
    const all = [{ id: "all", label: t("f.all", "All") }].concat(CATEGORIES.map((c) => ({ id: c.id, label: pick(c, "name") })));
    $("cat-chips").innerHTML = all.map((c) => {
      const n = c.id === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c.id).length;
      return `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${state.cat === c.id}">${esc(c.label)}<span class="count">${n}</span></button>`;
    }).join("");
  }

  function results() {
    let list = PRODUCTS.filter((p) =>
      (state.cat === "all" || p.category === state.cat) &&
      (state.metal === "all" || p.metal === state.metal) &&
      (state.purity === "all" || p.purity === state.purity));

    if (state.sort === "featured") list = list.slice().sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    if (state.sort === "new") list = list.slice().sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    if (state.sort === "light") list = list.slice().sort((a, b) => a.weight - b.weight);
    if (state.sort === "heavy") list = list.slice().sort((a, b) => b.weight - a.weight);
    return list;
  }

  function render() {
    const list = results();
    $("grid").innerHTML = list.map(RB.productCard).join("");
    $("empty").hidden = list.length > 0;
    $("count").textContent = list.length === 1 ? t("f.one", "1 piece") : `${list.length} ${t("f.many", "pieces")}`;
    $("cat-chips").querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.cat === state.cat)));
    RB.observe($("grid"));

    const q = new URLSearchParams();
    if (state.cat !== "all") q.set("cat", state.cat);
    if (state.metal !== "all") q.set("metal", state.metal);
    if (state.purity !== "all") q.set("purity", state.purity);
    if (state.sort !== "featured") q.set("sort", state.sort);
    history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : ""));
  }

  $("cat-chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    state.cat = b.dataset.cat;
    render();
  });
  $("f-metal").addEventListener("change", (e) => { state.metal = e.target.value; render(); });
  $("f-purity").addEventListener("change", (e) => { state.purity = e.target.value; render(); });
  $("f-sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("reset").addEventListener("click", () => {
    Object.assign(state, { cat: "all", metal: "all", purity: "all" });
    $("f-metal").value = "all"; $("f-purity").value = "all";
    render();
  });

  function full() { options(); chips(); render(); }
  full();
  document.addEventListener("rb:lang", full);
})();
