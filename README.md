# KIMCHIBOX EXPRESS — Official Website

Static, self-contained one-page website for **KIMCHIBOX EXPRESS** (`www.kimchiboxexpress.com`),
built in the bright white & crimson (`#CE1212`) "Yummy" restaurant-template style.

No build step, no framework, no external CDN requests — every image, font, style and script is
inside this folder and referenced with relative paths.

## Folder structure

```
kimchibox-site/
├── index.html              ← the whole site (Hero, About, Video, Menu, Gallery, Order/QR, Contact)
├── 404.html                ← friendly not-found page
├── robots.txt / sitemap.xml
├── CNAME                   ← custom domain for GitHub Pages (ignored elsewhere)
├── _headers                ← cache/security headers for Cloudflare Pages / Netlify
└── assets/
    ├── css/style.css       ← all styles (responsive, reduced-motion aware)
    ├── js/main.js          ← tabs, video modal, lightbox, mobile nav, scroll effects
    ├── fonts/              ← Barlow Condensed + Inter (woff2, latin + latin-ext incl. ₱)
    └── img/                ← optimized photos (logo, dishes, packaging, QR, menu poster…)
```

## What is on the page

| Section | Contents |
|---|---|
| Hero | Official KB KIMCHIBOX logo, "Fresh Korean Flavors, Your Way", **Starting at ₱99 · Free Delivery for Group Pre-Orders**, `Order Now` (→ #order) + `Watch Video` (modal, youtu.be/jE2v4Z6zrh4), Meat Lover's Bibimbap ₱129 circle photo |
| About & Concept | Smiling female & male staff in red-and-white KB KIMCHIBOX uniforms + "Friendly Team · Consistent Taste" story card, 4 highlight cards (chef-free consistent taste, free group delivery, clean grab-and-go packaging, ready in minutes), 3-step concept |
| Store Models | 3 cards: 01 Grab & Go Kiosk, 02 Convenience Storefront (storefront-day.jpg), 03 Central Delivery Hub |
| 2-Minute Intro | Embedded YouTube `jE2v4Z6zrh4` + "Why KIMCHIBOX Express?" checklist |
| Menu (tabs) | ① Kimchi Fried Rice ₱99 in the white paper KB bento box + 6 add-on toppings (+₱20 ~ +₱50) ② Fresh Kimbap: Classic Veggie ₱99 / Tuna Mayo ₱119 / Spam & Cheese ₱129 / Pork Bulgogi ₱139 / Tonkatsu ₱139 ③ Signature Bowls: Meat Lover's Bibimbap (1000 ml) ₱129. No Jajang / Curry items. Downloadable **Menu Poster** (`assets/img/menu-poster.png`) |
| Gallery | 9 photos: smiling staff team, the 3 store models, white paper bento box (open & closed), carrier bag, bibimbap, kimbap in a mosaic with lightbox (prev/next) |
| Order & QR | Official QR code (`qr-order.jpg`, links to the Google order form), 3 order steps, **Group Pre-Order (Free Delivery)** → `https://docs.google.com/forms/d/e/1FAIpQLSdKvu_EqyWJMI_u9c1Uv706XXbiXgxENoVeCw3m5gdzbQ77Xw/viewform`, QR download |
| Contact & Delivery | Group pre-orders, delivery areas (BGC · Pasay · Ortigas next), order form link |
| Footer | Logo, quick links, downloads, © line |

## Preview locally

```bash
cd kimchibox-site
python3 -m http.server 8000
# open http://localhost:8000/
```

## Deploy (pick one — all free, all support the custom domain)

### Cloudflare Pages (recommended)
1. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Upload assets** (or connect the Git repo).
2. Upload the contents of `kimchibox-site/` (root = this folder, so `index.html` is at the site root).
3. **Custom domains** → add `www.kimchiboxexpress.com` (and redirect `kimchiboxexpress.com` → `www`).
4. `_headers` is picked up automatically.

### Netlify
1. Netlify → **Add new site → Deploy manually** → drag this `kimchibox-site/` folder.
2. Domain settings → add `www.kimchiboxexpress.com`; enable HTTPS.
3. If the old Google Site is still connected to the domain, first remove the custom domain mapping in
   Google Sites (Settings → Custom domains) so the DNS can point to the new host.

### GitHub Pages
1. Push the contents of `kimchibox-site/` to a repository branch (e.g. `main` / `/root`).
2. Settings → Pages → Custom domain `www.kimchiboxexpress.com` (the `CNAME` file is already here) → Enforce HTTPS.

## Notes for whoever edits it later

- `https://www.kimchiboxexpress.com/order-form` is the existing **Google Sites** order form page. If the new
  static site replaces that Google Site at the same domain, the `/order-form` path must be re-created (or the
  links in `index.html` — search for `order-form`, 4 links — pointed at the new form URL).
- The YouTube video is embedded from `https://www.youtube.com/embed/jE2v4Z6zrh4` (unlisted).
- The QR code image (`assets/img/qr-order.jpg`) is the official working QR — it opens the Google order form
  above directly (decoded and verified).
- All prices are in Philippine pesos (₱).
