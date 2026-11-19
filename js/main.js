/* ==========================================================================
   RAJDIP BANGLES — shared site script
   Header/footer, language toggle, live rate estimate, open-now status,
   product cards, scroll reveal. Loaded on every page after config.js,
   products.js and i18n.js.
   ========================================================================== */
(function () {
  "use strict";

  const S = window.SITE;
  const RB = (window.RB = {});

  /* ------------------------------------------------------------------ *
   * 1. Language
   * ------------------------------------------------------------------ */
  const LANG_KEY = "rb-lang";
  let lang = "en";
  try { lang = localStorage.getItem(LANG_KEY) === "gu" ? "gu" : "en"; } catch (e) {}

  RB.lang = () => lang;
  /** Translate: returns Gujarati if the Gujarati page is on and a translation exists. */
  RB.t = (key, en) => (lang === "gu" && window.I18N_GU && window.I18N_GU[key]) || en;
  /** Pick a localised field from a data object, e.g. RB.pick(product, "name"). */
  RB.pick = (obj, field) => (lang === "gu" && obj[field + "_gu"]) || obj[field];
  const t = RB.t;

  function applyStaticTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      const gu = window.I18N_GU && window.I18N_GU[el.dataset.i18n];
      el.innerHTML = lang === "gu" && gu ? gu : el.dataset.en;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      if (el.dataset.enPh === undefined) el.dataset.enPh = el.getAttribute("placeholder") || "";
      const gu = window.I18N_GU && window.I18N_GU[el.dataset.i18nPh];
      el.setAttribute("placeholder", lang === "gu" && gu ? gu : el.dataset.enPh);
    });
  }

  function setLang(next) {
    lang = next === "gu" ? "gu" : "en";
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    document.documentElement.lang = lang;
    renderChrome();
    applyStaticTranslations();
    wireLinks();
    document.dispatchEvent(new CustomEvent("rb:lang", { detail: lang }));
    if (RB.rates) paintRates(RB.rates);
    paintOpenStatus();
  }
  RB.setLang = setLang;

  /* ------------------------------------------------------------------ *
   * 2. Icons (inline SVG, no external library)
   * ------------------------------------------------------------------ */
  const P = {
    phone: '<path d="M21.5 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.6 3.7 2 2 0 0 1 3.6 1.5h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L7.6 9.2a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.8 2.2z"/>',
    whatsapp: '<path fill="currentColor" stroke="none" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.11.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z"/>',
    instagram: '<rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r=".9" fill="currentColor"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2.5H7.5v4H10V21h4v-6.5h3l.5-4H14V8.5c0-.3.2-.5.5-.5z"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
    pin: '<path d="M12 21.5s-7.5-6.4-7.5-12a7.5 7.5 0 0 1 15 0c0 5.6-7.5 12-7.5 12z"/><circle cx="12" cy="9.5" r="2.6"/>',
    clock: '<circle cx="12" cy="12" r="9.2"/><path d="M12 7v5.2l3.4 2"/>',
    mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="M3 6.5l9 6.3 9-6.3"/>',
    menu: '<path d="M3 7h18M3 12h18M9 17h12"/>',
    close: '<path d="M5 5l14 14M19 5L5 19"/>',
    arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
    arrowUpRight: '<path d="M7 17L17 7M8 7h9v9"/>',
    shield: '<path d="M12 2.8l7.5 3.1v5.4c0 4.6-3.1 8.5-7.5 10-4.4-1.5-7.5-5.4-7.5-10V5.9L12 2.8z"/><path d="M8.7 12.1l2.3 2.3 4.4-4.6"/>',
    target: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="3.4"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>',
    zap: '<path d="M13.2 2.2L4.4 13.6h6.8l-1 8.2 8.8-11.4h-6.8l1-8.2z"/>',
    store: '<path d="M3.2 9.4L4.8 3.8h14.4l1.6 5.6M3.2 9.4V20.5h17.6V9.4M3.2 9.4c0 1.6 1.3 2.7 2.9 2.7s2.9-1.1 2.9-2.7c0 1.6 1.3 2.7 3 2.7s3-1.1 3-2.7c0 1.6 1.3 2.7 2.9 2.7s2.9-1.1 2.9-2.7M9.5 20.5v-5.2h5v5.2"/>',
    truck: '<path d="M2.5 6h11.5v10H2.5zM14 9.5h4.2l3.3 3.4V16H14"/><circle cx="6.5" cy="17.8" r="1.8"/><circle cx="17.5" cy="17.8" r="1.8"/>',
    pen: '<path d="M4 20l1-4.2L16.3 4.5a2.1 2.1 0 0 1 3 0l.2.2a2.1 2.1 0 0 1 0 3L8.2 19 4 20zM14.5 6.3l3.2 3.2"/>',
    exchange: '<path d="M4 9.5h14.5L15 6M20 14.5H5.5L9 18"/>',
    coins: '<ellipse cx="12" cy="6.2" rx="7.5" ry="2.9"/><path d="M4.5 6.2v5.4c0 1.6 3.4 2.9 7.5 2.9s7.5-1.3 7.5-2.9V6.2M4.5 11.6V17c0 1.6 3.4 2.9 7.5 2.9s7.5-1.3 7.5-2.9v-5.4"/>',
    calendar: '<rect x="3" y="4.6" width="18" height="16.4" rx="2"/><path d="M3 9.6h18M8 2.6v4M16 2.6v4M8.5 14.2l2.2 2.2 4.6-4.4"/>',
    tool: '<path d="M14.7 6.3a4.1 4.1 0 0 0 5.4 5.3l.4-.4-2.6-2.6 1.7-1.7-1.6-1.6-1.7 1.7-2.6-2.6-.4.4a4.1 4.1 0 0 0 .2 4.2L3.8 17.8a1.8 1.8 0 0 0 2.5 2.5l9.3-9.3"/>',
    heart: '<path d="M12 20.3s-7.8-4.6-7.8-10.6A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.8 2.4c0 6-7.8 10.6-7.8 10.6z"/>',
    video: '<rect x="2.5" y="6" width="13" height="12" rx="2"/><path d="M15.5 10.3l6-3.3v10l-6-3.3"/>',
    share: '<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.7l7.4-4.3M8.3 13.3l7.4 4.3"/>',
    check: '<path d="M4.5 12.5l4.6 4.6L19.5 6.5"/>',
    gem: '<path d="M6.2 3.5h11.6L21.5 9 12 21 2.5 9l3.7-5.5zM2.5 9h19M9 3.5L12 9l3-5.5M12 21L8.8 9M12 21l3.2-12"/>',
    sparkle: '<path d="M12 2.8l1.9 5.5 5.6 1.9-5.6 1.9L12 17.6l-1.9-5.5-5.6-1.9 5.6-1.9L12 2.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"/>',
    info: '<circle cx="12" cy="12" r="9.2"/><path d="M12 11v5.5M12 7.6v.2"/>',
    nav: '<path d="M3 11.2L21 3l-8.2 18-2-7.8L3 11.2z"/>',
    scale: '<path d="M12 3.5v17M6 20.5h12M4.5 7h15M7.5 7l-3 7.2a3 3 0 0 0 6 0L7.5 7zM16.5 7l-3 7.2a3 3 0 0 0 6 0L16.5 7z"/>',
    rupee: '<path d="M6.5 3.5h11M6.5 8.3h11M6.5 13.2l8.6 7.8M6.5 13.2h3c5.8 0 5.8-9.7 0-9.7"/>',
    globe: '<circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4M12 2.8c2.5 2.6 3.7 5.6 3.7 9.2s-1.2 6.6-3.7 9.2c-2.5-2.6-3.7-5.6-3.7-9.2S9.5 5.4 12 2.8z"/>',
    ring: '<circle cx="12" cy="14.5" r="6.5"/><path d="M9 6.2L12 2.8l3 3.4-3 1.8-3-1.8z"/>',
  };
  RB.icon = (name, cls = "ico") =>
    `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${P[name] || ""}</svg></span>`;

  function hydrateIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach((el) => {
      el.outerHTML = RB.icon(el.dataset.icon, el.className || "ico");
    });
  }
  RB.hydrateIcons = hydrateIcons;

  /* ------------------------------------------------------------------ *
   * 3. Contact helpers
   * ------------------------------------------------------------------ */
  RB.wa = (msg) =>
    `https://wa.me/${S.contact.whatsapp}?text=${encodeURIComponent(msg || t("wa.default", "Hello Rajdip Bangles! I'd like to know more about your jewellery."))}`;
  RB.tel = () => `tel:${S.contact.phone}`;

  /* Fill links that carry data-link="whatsapp|call|map|instagram" */
  function wireLinks(root = document) {
    root.querySelectorAll("[data-link]").forEach((a) => {
      const k = a.dataset.link;
      if (k === "call") a.href = RB.tel();
      if (k === "whatsapp") a.href = RB.wa(a.dataset.msg);
      if (k === "map") a.href = S.contact.mapLink;
      if (k === "instagram") a.href = S.contact.instagram;
      if (k !== "call") { a.target = "_blank"; a.rel = "noopener"; }
    });
    root.querySelectorAll("[data-fill]").forEach((el) => {
      const k = el.dataset.fill;
      if (k === "phone") el.textContent = S.contact.phoneDisplay;
      if (k === "address") el.textContent = RB.pick(S.contact, "address");
      if (k === "insta") el.textContent = S.contact.instagramHandle;
      if (k === "year") el.textContent = new Date().getFullYear();
      if (k === "years") el.textContent = new Date().getFullYear() - S.brand.founded;
    });
    root.querySelectorAll("iframe[data-map]").forEach((f) => { if (!f.src) f.src = S.contact.mapEmbed; });
  }
  RB.wireLinks = wireLinks;

  /* ------------------------------------------------------------------ *
   * 4. Header, drawer, footer, floating WhatsApp
   * ------------------------------------------------------------------ */
  const NAV = [
    { href: "index.html", key: "nav.home", en: "Home", page: "home" },
    { href: "collections.html", key: "nav.collections", en: "Collections", page: "collections" },
    { href: "about.html", key: "nav.about", en: "Our Story", page: "about" },
    { href: "gold-scheme.html", key: "nav.scheme", en: "Gold Scheme", page: "scheme" },
    { href: "contact.html", key: "nav.contact", en: "Contact", page: "contact" },
  ];
  const page = document.body.dataset.page || "";

  const logoSVG = `
    <svg class="logo__mark" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" stroke-width="1"/>
      <circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="2.4"/>
      <circle cx="24" cy="24" r="15.6" fill="none" stroke="currentColor" stroke-width=".6" stroke-dasharray="1.2 2.2"/>
      <text x="24" y="29.4" text-anchor="middle" font-size="15" font-weight="600" fill="#2a1c11" letter-spacing=".5">${S.brand.monogram}</text>
    </svg>`;

  RB.logo = (dark) => `
    <a href="index.html" class="logo" aria-label="${S.brand.name} — home">
      ${logoSVG.replace("#2a1c11", dark ? "#f3e9d4" : "#2a1c11")}
      <span class="logo__text"><span class="logo__name">RAJDIP</span><span class="logo__sub">Bangles · Est. ${S.brand.founded}</span></span>
    </a>`;

  function rateItem(key, label) {
    return `<span class="topbar__rate">${label} <b data-rate="${key}">—</b><small>/g</small><span class="chg" data-rate-change="${key}"></span></span>`;
  }

  function headerHTML() {
    const links = NAV.map((n) => `<a href="${n.href}"${n.page === page ? ' aria-current="page"' : ""}>${t(n.key, n.en)}</a>`).join("");
    const dlinks = NAV.map((n) => `<a href="${n.href}"${n.page === page ? ' aria-current="page"' : ""}>${t(n.key, n.en)}${RB.icon("arrow")}</a>`).join("");
    return `
      <div class="topbar" id="rb-topbar">
        <div class="wrap topbar__inner">
          <div class="topbar__rates">
            <span class="topbar__label"><span class="live-dot"></span>${t("top.rates", "Today's indicative rates")}</span>
            ${rateItem("gold24", "24K")}${rateItem("gold22", "22K")}${rateItem("gold18", "18K")}${rateItem("silver", t("metal.silver", "Silver"))}
          </div>
          <div class="topbar__right">
            <span data-open-status></span>
            <a href="${RB.tel()}">${RB.icon("phone")}${S.contact.phoneDisplay}</a>
          </div>
        </div>
      </div>
      <header class="header" id="rb-header">
        <div class="wrap header__inner">
          ${RB.logo(false)}
          <nav class="nav" aria-label="Main">${links}</nav>
          <div class="header__actions">
            <div class="lang-toggle" role="group" aria-label="Language">
              <button type="button" data-lang="en" aria-pressed="${lang === "en"}">EN</button>
              <button type="button" data-lang="gu" lang="gu" aria-pressed="${lang === "gu"}">ગુજ</button>
            </div>
            <a class="btn btn--ghost header__call" href="${RB.tel()}">${RB.icon("phone")}<span>${t("hdr.call", "Call")}</span></a>
            <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="rb-drawer">${RB.icon("menu")}</button>
          </div>
        </div>
      </header>
      <div class="drawer" id="rb-drawer" aria-hidden="true">
        <div class="drawer__scrim" data-close></div>
        <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div class="drawer__top">${RB.logo(false)}<button class="menu-btn" style="display:inline-flex" type="button" aria-label="Close menu" data-close>${RB.icon("close")}</button></div>
          <nav class="drawer__nav" aria-label="Mobile">${dlinks}</nav>
          <div class="drawer__info">
            <strong>${t("drawer.visit", "Visit the showroom")}</strong>
            <span>${RB.pick(S.contact, "address")}</span>
            <span data-open-status></span>
          </div>
          <div class="btn-row">
            <a class="btn" href="${RB.tel()}">${RB.icon("phone")}${S.contact.phoneDisplay}</a>
            <a class="btn btn--wa" href="${RB.wa()}" target="_blank" rel="noopener">${RB.icon("whatsapp")}${t("wa.chat", "Chat on WhatsApp")}</a>
          </div>
        </div>
      </div>`;
  }

  function footerHTML() {
    const cats = (window.CATEGORIES || []).map((c) => `<li><a href="collections.html?cat=${c.id}">${RB.pick(c, "name")}</a></li>`).join("");
    const nav = NAV.map((n) => `<li><a href="${n.href}">${t(n.key, n.en)}</a></li>`).join("");
    const social = [
      S.contact.instagram && `<a href="${S.contact.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${RB.icon("instagram")}</a>`,
      S.contact.facebook && `<a href="${S.contact.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${RB.icon("facebook")}</a>`,
      S.contact.youtube && `<a href="${S.contact.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${RB.icon("youtube")}</a>`,
      `<a href="${RB.wa()}" target="_blank" rel="noopener" aria-label="WhatsApp">${RB.icon("whatsapp")}</a>`,
    ].filter(Boolean).join("");
    return `
      <footer class="footer">
        <div class="wrap">
          <div class="footer__grid">
            <div class="footer__about">
              ${RB.logo(true)}
              <p>${t("footer.about", "Bangle makers of Mandvi since 2000. CNC-precise gold, silver and diamond jewellery — made in our own workshop, sold direct to families and wholesale to retailers.")}</p>
              <div class="footer__social">${social}</div>
            </div>
            <div><h4>${t("footer.explore", "Explore")}</h4><ul>${nav}</ul></div>
            <div><h4>${t("footer.collections", "Collections")}</h4><ul>${cats}</ul></div>
            <div>
              <h4>${t("footer.visit", "Visit Us")}</h4>
              <ul class="footer__contact">
                <li>${RB.icon("pin")}<a href="${S.contact.mapLink}" target="_blank" rel="noopener">${RB.pick(S.contact, "address")}</a></li>
                <li>${RB.icon("phone")}<a href="${RB.tel()}">${S.contact.phoneDisplay}</a></li>
                ${S.contact.email ? `<li>${RB.icon("mail")}<a href="mailto:${S.contact.email}">${S.contact.email}</a></li>` : ""}
                <li>${RB.icon("clock")}<span>${t("footer.hours", "Tue – Sun: 9 AM – 9 PM<br>Monday: 10 AM – 8 PM")}</span></li>
              </ul>
            </div>
          </div>
          <div class="footer__big" aria-hidden="true">RAJDIP</div>
          <div class="footer__bottom">
            <span>© ${new Date().getFullYear()} ${S.brand.name}. ${t("footer.rights", "All rights reserved.")}</span>
            <span>${t("footer.note", "BIS hallmarked jewellery · Rates shown are indicative, not a quote.")}</span>
          </div>
        </div>
      </footer>
      <a class="wa-float" href="${RB.wa()}" target="_blank" rel="noopener" aria-label="WhatsApp">
        ${RB.icon("whatsapp")}<span class="wa-float__label">${t("wa.label", "Questions? Chat with us")}</span>
      </a>`;
  }

  function renderChrome() {
    // Header: replace placeholder (or previous render) so header is a direct child of <body> (needed for sticky)
    document.querySelectorAll("#rb-topbar, #rb-header, #rb-drawer").forEach((n) => n.remove());
    const hph = document.getElementById("site-header");
    const hostH = hph || document.body.firstElementChild;
    hostH.insertAdjacentHTML(hph ? "beforebegin" : "beforebegin", headerHTML());
    if (hph) hph.remove();

    document.querySelectorAll("footer.footer, .wa-float").forEach((n) => n.remove());
    const fph = document.getElementById("site-footer");
    if (fph) { fph.insertAdjacentHTML("beforebegin", footerHTML()); fph.remove(); }
    else document.querySelector("main")?.insertAdjacentHTML("afterend", footerHTML());

    bindHeader();
  }

  function bindHeader() {
    const header = document.getElementById("rb-header");
    const drawer = document.getElementById("rb-drawer");
    const openBtn = header.querySelector(".menu-btn");
    const toggle = (open) => {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      openBtn.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("no-scroll", open);
      if (open) drawer.querySelector(".drawer__nav a")?.focus();
    };
    openBtn.addEventListener("click", () => toggle(true));
    drawer.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => toggle(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("is-open")) toggle(false); });

    document.querySelectorAll(".lang-toggle button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    onScroll();
  }

  function onScroll() {
    const h = document.getElementById("rb-header");
    if (h) h.classList.toggle("is-scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ------------------------------------------------------------------ *
   * 5. Opening hours
   * ------------------------------------------------------------------ */
  const DAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const DAYS_GU = ["રવિવાર", "સોમવાર", "મંગળવાર", "બુધવાર", "ગુરુવાર", "શુક્રવાર", "શનિવાર"];
  RB.dayName = (i) => (lang === "gu" ? DAYS_GU : DAYS_EN)[i];
  RB.fmtHour = (h) => {
    const hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    const ap = hh >= 12 ? "PM" : "AM";
    const h12 = ((hh + 11) % 12) + 1;
    return `${h12}${mm ? ":" + String(mm).padStart(2, "0") : ""} ${ap}`;
  };

  /** Current day/hour in India, whatever the visitor's timezone. */
  RB.nowIST = () => {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    const get = (type) => parts.find((p) => p.type === type).value;
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    const hour = (parseInt(get("hour"), 10) % 24) + parseInt(get("minute"), 10) / 60;
    return { day, hour };
  };

  const fill = (tpl, map) => tpl.replace(/\{(\w)\}/g, (_, k) => map[k]);

  function openStatus() {
    const { day, hour } = RB.nowIST();
    const today = S.hours[day];
    const closed = t("open.closed", "Closed");
    if (today && hour >= today[0] && hour < today[1]) {
      return { open: true, text: `${t("open.now", "Open now")} · ${fill(t("open.untilT", "until {t}"), { t: RB.fmtHour(today[1]) })}` };
    }
    if (today && hour < today[0]) {
      return { open: false, text: `${closed} · ${fill(t("open.opensT", "opens at {t}"), { t: RB.fmtHour(today[0]) })}` };
    }
    for (let i = 1; i <= 7; i++) {
      const d = (day + i) % 7;
      if (S.hours[d]) {
        const tpl = i === 1 ? t("open.tomorrowT", "opens tomorrow at {t}") : t("open.dayT", "opens {d} at {t}");
        return { open: false, text: `${closed} · ${fill(tpl, { t: RB.fmtHour(S.hours[d][0]), d: RB.dayName(d) })}` };
      }
    }
    return { open: false, text: closed };
  }

  function paintOpenStatus() {
    const st = openStatus();
    document.querySelectorAll("[data-open-status]").forEach((el) => {
      el.textContent = st.text;
      if (el.classList.contains("open-pill")) el.classList.toggle("is-closed", !st.open);
    });
    document.querySelectorAll("[data-hours-table]").forEach((tbl) => {
      const { day } = RB.nowIST();
      const order = [1, 2, 3, 4, 5, 6, 0];
      tbl.innerHTML = order.map((d) => {
        const h = S.hours[d];
        return `<tr class="${d === day ? "is-today" : ""}"><td>${RB.dayName(d)}</td><td>${h ? `${RB.fmtHour(h[0])} – ${RB.fmtHour(h[1])}` : t("open.closed", "Closed")}</td></tr>`;
      }).join("");
    });
  }
  setInterval(paintOpenStatus, 60 * 1000);

  /* ------------------------------------------------------------------ *
   * 6. Gold & silver rates (indicative)
   * ------------------------------------------------------------------ */
  const TROY_OZ_G = 31.1034768;
  const RATE_CACHE = "rb-rates-v1";
  const API = [
    (d) => `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${d}/v1/currencies/inr.json`,
    (d) => `https://${d}.currency-api.pages.dev/v1/currencies/inr.json`,
  ];

  RB.inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

  async function fetchDay(d) {
    for (const url of API) {
      try {
        const r = await fetch(url(d), { cache: "no-cache" });
        if (r.ok) { const j = await r.json(); if (j && j.inr && j.inr.xau) return j; }
      } catch (e) { /* try next mirror */ }
    }
    throw new Error("rates unavailable");
  }

  function compute(json) {
    const cfg = S.rates;
    const g24 = (1 / json.inr.xau / TROY_OZ_G) * cfg.indiaFactorGold;
    const ag = (1 / json.inr.xag / TROY_OZ_G) * cfg.indiaFactorSilver;
    return { gold24: g24, gold22: (g24 * 22) / 24, gold18: g24 * 0.75, silver: ag };
  }

  function fromManual(estimated) {
    const m = S.rates.manual;
    return { gold24: m.gold24, gold22: m.gold22, gold18: m.gold18, silver: m.silver, date: m.date, change: {}, estimated };
  }

  async function loadRates() {
    const cfg = S.rates;
    if (cfg.mode === "manual") return fromManual(false);

    try {
      const c = JSON.parse(localStorage.getItem(RATE_CACHE) || "null");
      if (c && Date.now() - c.ts < cfg.refreshMinutes * 60000 && c.factorG === cfg.indiaFactorGold && c.factorS === cfg.indiaFactorSilver) return c.data;
    } catch (e) {}

    try {
      const latest = await fetchDay("latest");
      const now = compute(latest);
      const out = { ...now, date: latest.date, change: {}, estimated: true };
      try {
        const prev = new Date(latest.date + "T00:00:00Z");
        prev.setUTCDate(prev.getUTCDate() - 1);
        const before = compute(await fetchDay(prev.toISOString().slice(0, 10)));
        for (const k of Object.keys(now)) out.change[k] = ((now[k] - before[k]) / before[k]) * 100;
      } catch (e) { /* no change arrows, that's fine */ }
      try { localStorage.setItem(RATE_CACHE, JSON.stringify({ ts: Date.now(), data: out, factorG: cfg.indiaFactorGold, factorS: cfg.indiaFactorSilver })); } catch (e) {}
      return out;
    } catch (e) {
      try { const c = JSON.parse(localStorage.getItem(RATE_CACHE) || "null"); if (c) return c.data; } catch (e2) {}
      return fromManual(false);
    }
  }

  RB.fmtDate = (iso) => {
    try {
      return new Date(iso + "T00:00:00").toLocaleDateString(lang === "gu" ? "gu-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" });
    } catch (e) { return iso; }
  };

  function paintRates(r) {
    document.querySelectorAll("[data-rate]").forEach((el) => { el.textContent = RB.inr(r[el.dataset.rate]); el.classList.remove("skeleton"); });
    document.querySelectorAll("[data-rate-10g]").forEach((el) => { el.textContent = RB.inr(r[el.getAttribute("data-rate-10g")] * 10); el.classList.remove("skeleton"); });
    document.querySelectorAll("[data-rate-kg]").forEach((el) => { el.textContent = RB.inr(r[el.dataset.rateKg] * 1000); el.classList.remove("skeleton"); });
    document.querySelectorAll("[data-rate-change]").forEach((el) => {
      const c = r.change && r.change[el.dataset.rateChange];
      if (c === undefined || Math.abs(c) < 0.005) { el.textContent = ""; el.className = "chg"; return; }
      el.textContent = `${c > 0 ? "▲" : "▼"} ${Math.abs(c).toFixed(2)}%`;
      el.className = "chg " + (c > 0 ? "up" : "down");
    });
    document.querySelectorAll("[data-rate-date]").forEach((el) => { el.textContent = RB.fmtDate(r.date); });
  }

  RB.ratesReady = loadRates().then((r) => {
    RB.rates = r;
    paintRates(r);
    document.dispatchEvent(new CustomEvent("rb:rates", { detail: r }));
    return r;
  });
  RB.paintRates = () => RB.rates && paintRates(RB.rates);

  /* ------------------------------------------------------------------ *
   * 7. Product helpers
   * ------------------------------------------------------------------ */
  RB.metalName = (m) => ({ gold: t("metal.gold", "Gold"), silver: t("metal.silver", "Silver"), platinum: t("metal.platinum", "Platinum") }[m] || m);
  RB.purityLabel = (p) => {
    if (p.metal === "gold") return `${p.purity} ${RB.metalName("gold")}`;
    if (p.metal === "silver") return p.purity.replace("Silver", RB.metalName("silver"));
    return `${RB.metalName("platinum")} ${p.purity.replace("Pt ", "")}`;
  };
  RB.categoryName = (id) => { const c = (window.CATEGORIES || []).find((x) => x.id === id); return c ? RB.pick(c, "name") : id; };
  RB.esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  RB.productCard = (p, i = 0) => {
    const name = RB.esc(RB.pick(p, "name"));
    return `
      <article class="card" data-reveal style="--d:${(i % 4) * 0.08}s">
        <div class="card__media">
          ${p.isNew ? `<span class="badge">${t("card.new", "New")}</span>` : ""}
          <img src="${p.images[0]}" alt="${name}" loading="lazy" decoding="async" width="800" height="1000">
        </div>
        <div class="card__body">
          <span class="card__meta">${RB.purityLabel(p)}</span>
          <h3 class="card__title">${name}</h3>
          <span class="card__sub">${t("card.approx", "approx.")} ${p.weight} g · ${RB.categoryName(p.category)}</span>
        </div>
        <a class="card__link" href="product.html?id=${encodeURIComponent(p.id)}" aria-label="${name}"></a>
      </article>`;
  };

  /* ------------------------------------------------------------------ *
   * 8. Scroll reveal
   * ------------------------------------------------------------------ */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;
  RB.observe = (root = document) => {
    root.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => (io ? io.observe(el) : el.classList.add("is-visible")));
  };

  /* ------------------------------------------------------------------ *
   * 9. Boot
   * ------------------------------------------------------------------ */
  document.documentElement.lang = lang;
  renderChrome();
  hydrateIcons();
  applyStaticTranslations();
  wireLinks();
  paintOpenStatus();
  RB.observe();
})();
