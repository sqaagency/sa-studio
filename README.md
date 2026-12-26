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
