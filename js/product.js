/* Product detail page: product.html?id=rb-b01 */
(function () {
  "use strict";
  const { t, pick, esc, icon } = RB;

  const id = new URLSearchParams(location.search).get("id");
  const product = PRODUCTS.find((p) => p.id === id);
  const root = document.getElementById("pdp");

  function enquiryMsg(p) {
    return t("pdp.msg", "Hello Rajdip Bangles, I am interested in this piece:") +
      `\n${p.name} (${p.id}) — ${p.purity}, approx. ${p.weight} g\n` +
      t("pdp.msg2", "Please share the price and availability.") + `\n${location.href}`;
  }

  function rateKey(p) {
    if (p.metal === "silver") return "silver";
    if (p.metal === "platinum") return null;
    return { "24K": "gold24", "22K": "gold22", "18K": "gold18" }[p.purity] || null;
  }

  function hallmark(p) {
    if (p.metal === "gold") return t("pdp.hmGold", "BIS hallmark with 6-digit HUID");
    if (p.metal === "silver") return t("pdp.hmSilver", "Purity stamped (") + p.purity.replace(" Silver", "") + ")";
    return t("pdp.hmPt", "Pt 950 stamped");
  }

  function notFound() {
    document.title = "Not found · Rajdip Bangles";
    root.innerHTML = `
      <div class="empty" style="padding-block:120px">
        <div class="ornament"><i></i></div>
        <h1 class="h-2">${t("pdp.nf", "We couldn't find that piece")}</h1>
        <p class="muted">${t("pdp.nfL", "It may have been sold or renamed. Browse the collection or ask us on WhatsApp.")}</p>
        <div class="btn-row" style="justify-content:center"><a class="btn" href="collections.html">${t("hero.cta1", "Explore collections")}</a></div>
      </div>`;
    document.getElementById("related-wrap").hidden = true;
    document.getElementById("mobile-cta").remove();
    document.body.classList.remove("has-mobile-cta");
  }

  function render() {
    if (!product) return notFound();
    const p = product;
    const name = esc(pick(p, "name"));
    document.title = `${p.name} · Rajdip Bangles`;
    document.querySelector('meta[name="description"]').setAttribute("content", `${p.name} — ${p.purity}, approx. ${p.weight} g. ${p.description}`);

    const thumbs = p.images.length > 1
      ? `<div class="gallery__thumbs">${p.images.map((src, i) => `<button type="button" data-src="${src}" aria-current="${i === 0}" aria-label="Image ${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join("")}</div>`
      : "";

    const rk = rateKey(p);
    const rateLine = rk
      ? `${icon("rupee")}<span>${t("pdp.rateToday", "Today's")} ${p.metal === "silver" ? t("metal.silver", "Silver") : p.purity} ${t("pdp.rate", "rate")}: <b data-rate="${rk}">—</b>/g <span class="muted small">(${t("pdp.indic", "indicative")})</span><br><span class="muted small">${t("pdp.formula", "Final price = weight × day's rate + making charges + 3% GST")}</span></span>`
      : `${icon("rupee")}<span>${t("pdp.ptRate", "Platinum rate is shared on request — call or WhatsApp us.")}</span>`;

    const wa = RB.wa(enquiryMsg(p));

    root.innerHTML = `
      <div class="pdp">
        <div class="gallery">
          <div class="gallery__main" id="g-main"><img src="${p.images[0]}" alt="${name}" width="1000" height="1250"></div>
          ${thumbs}
        </div>
        <div class="pdp__info">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a href="index.html">${t("nav.home", "Home")}</a><span aria-hidden="true">/</span>
            <a href="collections.html">${t("nav.collections", "Collections")}</a><span aria-hidden="true">/</span>
            <a href="collections.html?cat=${p.category}">${esc(RB.categoryName(p.category))}</a>
          </nav>
          <div class="pills">
            <span class="pill">${RB.purityLabel(p)}</span>
            ${p.isNew ? `<span class="pill">${t("card.new", "New")}</span>` : ""}
            ${(p.tags || []).map((tg) => `<span class="pill">${esc(tg)}</span>`).join("")}
          </div>
          <h1 class="h-1" style="font-size:clamp(2.2rem,4vw,3.4rem)">${name}</h1>
          <p class="lead">${esc(pick(p, "description"))}</p>

          <dl class="specs">
            <div><dt>${t("pdp.metal", "Metal")}</dt><dd>${RB.purityLabel(p)}</dd></div>
            <div><dt>${t("pdp.weight", "Weight")}</dt><dd>${t("card.approx", "approx.")} ${p.weight} g <span class="muted small">· ${t("pdp.weightNote", "exact weight confirmed at billing")}</span></dd></div>
            ${p.sizes ? `<div><dt>${t("pdp.sizes", "Sizes")}</dt><dd>${esc(p.sizes)}</dd></div>` : ""}
            <div><dt>${t("pdp.hallmark", "Hallmark")}</dt><dd>${hallmark(p)}</dd></div>
            <div><dt>${t("pdp.code", "Product code")}</dt><dd>${esc(p.id.toUpperCase())}</dd></div>
          </dl>

          <div class="rate-note">${rateLine}</div>

          <div class="btn-row">
            <a class="btn btn--wa" href="${wa}" target="_blank" rel="noopener">${icon("whatsapp")}<span>${t("pdp.enquire", "Enquire on WhatsApp")}</span></a>
            <a class="btn btn--ghost" href="${RB.tel()}">${icon("phone")}<span>${t("pdp.call", "Call to order")}</span></a>
          </div>

          <div class="notice">${icon("info")}<p>${t("pdp.notice", "We don't sell online. Every piece is sold in person or over a call — so you can see it, check the weight and verify the hallmark before you pay.")}</p></div>

          <div class="assure">
            <div>${icon("shield")}<span>${t("pdp.a1", "BIS hallmarked")}</span></div>
            <div>${icon("scale")}<span>${t("pdp.a2", "Weighed in front of you")}</span></div>
            <div>${icon("exchange")}<span>${t("pdp.a3", "Exchange & buyback")}</span></div>
          </div>

          <button class="share-btn" type="button" id="share">${icon("share")}<span>${t("pdp.share", "Share this piece")}</span></button>
        </div>
      </div>`;

    document.getElementById("mobile-cta").innerHTML = `
      <a class="btn btn--ghost" href="${RB.tel()}">${icon("phone")}<span>${t("hdr.call", "Call")}</span></a>
      <a class="btn btn--wa" href="${wa}" target="_blank" rel="noopener">${icon("whatsapp")}<span>WhatsApp</span></a>`;

    // Gallery: thumbs + click-to-zoom
    const main = document.getElementById("g-main");
    const mainImg = main.querySelector("img");
    root.querySelectorAll(".gallery__thumbs button").forEach((b) => b.addEventListener("click", () => {
      mainImg.src = b.dataset.src;
      root.querySelectorAll(".gallery__thumbs button").forEach((x) => x.setAttribute("aria-current", String(x === b)));
    }));
    main.addEventListener("click", (e) => {
      const z = main.classList.toggle("is-zoomed");
      if (z) { const r = main.getBoundingClientRect(); mainImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; }
    });
    main.addEventListener("mousemove", (e) => {
      if (!main.classList.contains("is-zoomed")) return;
      const r = main.getBoundingClientRect();
      mainImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    });

    // Share
    document.getElementById("share").addEventListener("click", async () => {
      const data = { title: p.name + " · Rajdip Bangles", url: location.href };
      try {
        if (navigator.share) await navigator.share(data);
        else { await navigator.clipboard.writeText(location.href); document.querySelector("#share span").textContent = t("pdp.copied", "Link copied"); }
      } catch (e) {}
    });

    // Related: same category first, then others
    const related = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category)
      .concat(PRODUCTS.filter((x) => x.id !== p.id && x.category !== p.category && x.featured))
      .slice(0, 4);
    document.getElementById("related").innerHTML = related.map(RB.productCard).join("");
    RB.observe();
    RB.paintRates();
  }

  render();
  document.addEventListener("rb:lang", render);
})();
