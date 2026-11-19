# Rajdip Bangles — website

Showcase website for **Rajdip Bangles**, Mandvi, Vadodara (since 2000).
Plain HTML / CSS / JavaScript: no build step, no framework, deploys to Vercel as-is.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Collections (filters by category, metal, purity, sort) | `collections.html` |
| Product detail (`product.html?id=rb-b01`) | `product.html` |
| Our Story | `about.html` |
| Gold Savings Scheme (with calculator) | `gold-scheme.html` |
| Contact (form → WhatsApp) | `contact.html` |
| Not found | `404.html` |

Nothing is sold online. Every product has **Enquire on WhatsApp** and **Call to order** buttons.

## Run it locally

Double-click `index.html`, or use a local server (better):

```bash
npx serve .
```

## Editing — the 4 files you'll actually touch

| What | File |
|---|---|
| Phone, WhatsApp, address, hours, Instagram, rate settings, scheme terms, reviews | `js/config.js` |
| Products and categories | `js/products.js` |
| Gujarati text | `js/i18n.js` |
| Photos | `assets/images/` |

### Add a product
1. Put the photo in `assets/images/products/` (portrait 4:5 looks best, about 1000×1250 px, JPG under 200 KB).
2. In `js/products.js`, copy any `{ … }` block, give it a **new `id`**, and change the name, weight, purity and image path.
3. `featured: true` shows it on the homepage. `isNew: true` adds a "New" badge.

### Replace the placeholder photos
All current images are free stock photos from Pexels, used as placeholders. Replace each file **with the same file name** and the site updates automatically:

- `hero.jpg`: homepage main image
- `cat-*.jpg`: the 5 category cards
- `workshop-*.jpg`, `cnc-laser.jpg`: workshop and karigar photos (use real ones; they build trust)
- `founder-placeholder.jpg`: photo of Mihir Soni
- `store-display.jpg`: wholesale section
- `products/*.jpg`: product photos

### Gold and silver rates
- `mode: "auto"` (current): estimated daily from the international spot price, with a "▲/▼ %" change from the previous day. Free source, no API key.
- The `indiaFactorGold` / `indiaFactorSilver` numbers convert the international price to the Vadodara market price. They were calibrated on 18 Nov 2026. If the site drifts from your board rate, nudge them slightly.
- `mode: "manual"`: shows exactly the numbers in `manual: {…}`. These numbers are also the fallback if the internet feed is down.
- The site always labels rates **indicative**, excluding GST and making charges.

## ⚠️ Before going live, check these placeholders

- [ ] **Reviews** in `config.js` are samples (tagged "Sample" on the page). Replace them with real Google reviews and set `sample: false`.
- [ ] **Our Story** text (`about.html`) and timeline chapters are drafts. Confirm every line with the owner.
- [ ] **Gold scheme terms** (11 + 1 months, ₹1,000 minimum) are example values in `config.js`.
- [ ] **Product names, weights and descriptions** are examples.
- [ ] **Gujarati translations**: get a native speaker to proofread `js/i18n.js`.
- [ ] **Instagram** handle in `config.js` (`@aaryansilver23`): confirm it's the shop's account.
- [ ] **Email**: empty for now, so it's hidden. Add it in `config.js` and it appears in the footer.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com: **Add New → Project**, import the repo, Framework preset **Other**, then **Deploy**. No build command is needed.
3. `vercel.json` turns on clean URLs (`/collections` instead of `/collections.html`) and caching for images.
4. Add a custom domain under **Project → Settings → Domains**.

Or from the terminal: `npx vercel` inside this folder.

## Image credits
Placeholder photos are from [Pexels](https://www.pexels.com/license/), which is free to use with no attribution required. Replace them with the shop's own photos before launch.
