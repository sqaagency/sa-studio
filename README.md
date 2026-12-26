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
- Products: add/edit/delete, market price, supplier (wholesale) cost hidden from customers, delivery charges separate, stock, colours, sizes, minimum 3 photos enforced.
- Orders placed on the site are saved in Admin → Orders with status tracking.
- Settings: announcement, WhatsApp number, default delivery charges.
- Home Sections on/off, backup export/import JSON.

## Important — static hosting note
GitHub Pages is static: admin data (products/orders/admins) is stored in the browser (localStorage) of the device used. Customer orders also arrive on WhatsApp with full details. For multi-device admin + shared live catalog, connect a backend (e.g. Supabase) — ask SQA Agency to wire it.

## Catalog
18 products, each with 3 real photos. Winter suits: wholesale cost Rs 2,900 (admin only), market price Rs 4,999, delivery Rs 250 shown separately. Confirm supplier stock/price before dispatching each order.
