# S&A Studio — Creative Collective

Dropshipping storefront ready for GitHub Pages hosting (sqaagency account).

## Deploy
1. Create a public repo e.g. `sa-studio` under the sqaagency GitHub account.
2. Upload all files in this folder to the repo root (index.html, admin.html, assets/, images/).
3. Repo Settings → Pages → Deploy from branch `main` / root.
4. Site: https://sqaagency.github.io/sa-studio/ · Admin: https://sqaagency.github.io/sa-studio/admin.html

## Admin
- First visit to Admin: create the Super Admin account (name, email, password). All rights included.
- Rights per admin: products, orders, settings, sections, admins, export — tick to assign.
- Products: add/edit/delete, category + subcategory, market price, supplier (wholesale) cost hidden from customers, delivery charges separate, stock, colours, sizes, minimum 3 photos enforced.
- Orders placed on the site are saved in Admin → Orders with status tracking.
- Settings: announcement, WhatsApp number, default delivery charges.
- Home Sections on/off, backup export/import JSON.

## Important — static hosting note
GitHub Pages is static: admin data (products/orders/admins) is stored in the browser (localStorage) of the device used. Customer orders also arrive on WhatsApp with full details. For multi-device admin + shared live catalog, connect a backend (e.g. Supabase) — ask SQA Agency to wire it.

## Catalog
72 products — 6 categories, har category mein 2 subcategories, har subcategory mein 6 products, har product ki minimum 3 photos:
- Winter Suits: Embroidered 3PC Suits (6), Pashmina Shawl Suits (6) — wholesale cost Rs 2,900 (admin only), market price Rs 4,999
- Perfumes: Men's Perfumes (6), Women's Perfumes (6)
- Watches: Men's Watches (6), Women's Watches (6)
- Cosmetics: Lips & Face (6), Eyes & Palettes (6)
- Jewellery: Rings & Bangles (6), Necklaces & Earrings (6)
- Men: Kurtas (6), Shawls & Formal Wear (6)
Delivery Rs 250 har product par alag show hota hai. Winter suits ki photos real wholesale catalog se hain; baqi categories ki photos stock/sample hain — supplier se order confirm karne se pehle stock, price aur asal product photo confirm kar lein, admin panel se photo/price kabhi bhi badla ja sakta hai.

## Multiple pages (26 Dec 2026)
Site ab single-page nahi, multiple pages hain:
- `index.html` Home · `shop.html` Shop (search/filter/sort) · `collections.html` Collections
- `category.html?cat=<slug>` har category ka apna page · `subcategory.html?cat=<slug>&sub=<slug>` har subcategory ka apna page (6 products)
- `product.html?id=<id>` har product ka apna page (3+ photos gallery, colour/size/qty, delivery alag, related products)
- `about.html` · `faq.html` · `contact.html` · `policies.html` + `privacy-policy.html`, `terms.html`, `shipping-policy.html`, `returns-policy.html`
- `admin.html` full admin page (all rights waisay hi)
- Purane hash links (#shop, #admin waghera) naye pages par redirect ho jate hain. `sitemap.xml` mein tamam pages + 72 product URLs hain.

## Redesign 2026-12-26 (impressive banners / 3D / no overlap)
- Home: 4-banner auto carousel (Winter Suits, Perfumes, Watches, Jewellery) with dots, arrows, swipe, progress bar, Ken Burns zoom, sparkles, giant S&A watermark, 3 floating 3D product cards with mouse parallax.
- Signature Banners (3 promo cards), big split banner, trust row, animated announcement/marquee, rotating iridescent logo ring, WhatsApp float button.
- 3D: product/collection/promo/step cards tilt with glare on hover; reveal-on-scroll with fallback so text never stays hidden.
- Overlap fix: category/subcategory text is now in a solid panel BELOW the image with subcategory pills — no text over images. Product price row wraps cleanly.
- Same catalog: 72 products, 6 categories x 2 subcategories x 6, min 3 photos, market price, delivery Rs 250 separate. Admin/rights unchanged. Cache-bust ?v=20261226-redesign.
- Screenshot-verified locally (desktop hero/home, mobile home/shop, product page) + DOM counts: shop 72 cards, collections 18 cards, category 12, subcategory 6, admin Create Super Admin.

## Responsive + cards + number — 2026-12-26
- Fully responsive mobile/tablet/desktop: hamburger menu (<=900px), fluid grids, aspect-ratio product/collection cards, swipe filter-chip rows on mobile, 2-column product cards on phones, tablet hero 3D cards row, sticky WhatsApp buy bar on mobile product pages, no horizontal overlap (screenshot-verified 320/360/390/768/1024/1440).
- Cards added on Home: Shop by Subcategory (12 subcategory cards) + Best Seller Cards (8 product cards), Featured (12) and Collections (6) pehle se thay.
- WhatsApp/order number: +92 340 1609544 — footer har page par, Contact page par bara number card, tamam WhatsApp order buttons isi number par jate hain (purana saved number auto-migrate ho jata hai).
- Admin link nav/footer se remove kar diya hai. Admin sirf direct link se khulega: https://sqaagency.github.io/sa-studio/admin.html
- Cache-bust ?v=20261226-responsive.
