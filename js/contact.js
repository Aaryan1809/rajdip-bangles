/* Contact page: enquiry form → pre-filled WhatsApp message (no server needed) */
(function () {
  "use strict";
  const { t } = RB;
  const form = document.getElementById("enquiry");
  const interest = document.getElementById("f-interest");
  const mode = document.getElementById("f-mode");

  const INTERESTS = [
    ["Bangles", "int.bangles", "Bangles"],
    ["Rings", "int.rings", "Rings"],
    ["Diamond jewellery", "int.diamond", "Diamond jewellery"],
    ["Coins & bars", "int.coins", "Coins & bars"],
    ["Men's jewellery", "int.mens", "Men's jewellery"],
    ["Custom design", "int.custom", "Custom design"],
    ["Old gold exchange", "int.exchange", "Old gold exchange"],
    ["Buyback", "int.buyback", "Buyback"],
    ["Gold savings scheme", "int.scheme", "Gold savings scheme"],
    ["Repairs & polishing", "int.repair", "Repairs & polishing"],
    ["Bridal consultation", "int.bridal", "Bridal consultation"],
    ["Wholesale order", "int.wholesale", "Wholesale order"],
  ];
  const MODES = [
    ["Visit the showroom", "mode.visit", "Visiting the showroom"],
    ["Video call", "mode.video", "A WhatsApp video call"],
    ["Call back", "mode.call", "A call back"],
  ];

  function fillSelects() {
    const keepI = interest.value, keepM = mode.value;
    // value = English (what the owner receives), label = visitor's language
    interest.innerHTML = INTERESTS.map(([v, k, en]) => `<option value="${v}">${t(k, en)}</option>`).join("");
    mode.innerHTML = MODES.map(([v, k, en]) => `<option value="${v}">${t(k, en)}</option>`).join("");
    if (keepI) interest.value = keepI;
    if (keepM) mode.value = keepM;
    const pre = new URLSearchParams(location.search).get("interest");
    if (pre && !keepI) interest.value = pre;
  }

  const nameEl = document.getElementById("f-name");
  const phoneEl = document.getElementById("f-phone");
  const msgEl = document.getElementById("f-msg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameEl.value.trim();
    if (!name) { nameEl.focus(); nameEl.style.borderColor = "#9a3b26"; return; }
    const who = form.querySelector('input[name="who"]:checked').value;
    const lines = [
      "Hello Rajdip Bangles!",
      `Name: ${name}`,
      phoneEl.value.trim() && `Phone: ${phoneEl.value.trim()}`,
      `I am a: ${who}`,
      `Interested in: ${interest.value}`,
      `Preferred: ${mode.value}`,
      msgEl.value.trim() && `Message: ${msgEl.value.trim()}`,
    ].filter(Boolean);
    window.open(RB.wa(lines.join("\n")), "_blank", "noopener");
  });
  nameEl.addEventListener("input", () => (nameEl.style.borderColor = ""));

  fillSelects();
  document.addEventListener("rb:lang", fillSelects);
})();
