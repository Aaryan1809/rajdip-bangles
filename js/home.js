/* Homepage: categories, featured products, reviews, Instagram strip */
(function () {
  "use strict";
  const { t, pick, esc } = RB;

  function render() {
    // Categories
    const cats = document.getElementById("home-cats");
    cats.innerHTML = CATEGORIES.map((c, i) => `
      <a class="cat" href="collections.html?cat=${c.id}" data-reveal style="--d:${i * 0.07}s">
        <div class="arch-frame" style="width:100%"><div class="arch"><img src="${c.image}" alt="${esc(pick(c, "name"))}" loading="lazy" width="900" height="1200"></div></div>
        <h3>${esc(pick(c, "name"))}</h3>
        <p>${esc(pick(c, "blurb"))}</p>
      </a>`).join("");

    // Featured products
    const featured = PRODUCTS.filter((p) => p.featured).slice(0, 8);
    document.getElementById("home-featured").innerHTML = featured.map(RB.productCard).join("");

    // Reviews
    const S = window.SITE;
    const stars = "★★★★★";
    document.getElementById("home-reviews").innerHTML = S.reviews.map((r, i) => `
      <figure class="review" data-reveal style="--d:${i * 0.1}s">
        <div class="review__stars" aria-label="5 out of 5">${stars}</div>
        <p>${esc(pick(r, "text"))}</p>
        <footer><span><strong>${esc(r.name)}</strong> · ${esc(r.place)}</span>${r.sample ? `<span class="tag-sample">${t("rev.sample", "Sample")}</span>` : ""}</footer>
      </figure>`).join("");
    const g = document.getElementById("google-reviews-link");
    g.href = S.googleReviewsLink;

    // Instagram strip (uses product photos until real posts are added)
    document.getElementById("insta-strip").innerHTML = PRODUCTS.slice(0, 6).map((p) => `
      <a href="${S.contact.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><img src="${p.images[0]}" alt="" loading="lazy" width="400" height="400"></a>`).join("");

    RB.observe();
  }

  render();
  document.addEventListener("rb:lang", render);
})();
