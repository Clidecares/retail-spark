# Sell Surplus — prototype

A simple phone app for small shops in Africa. It tells the owner, in plain words:

- what to **buy more** of, what to **buy less** of and what to **stop buying**
- which **prices** can go up a little
- where goods are **spoiled or lost**
- what to **ask suppliers**

**Weekly count and deliveries:** on the Stock page, **Count my stock** lets the owner enter what is on the shelf and anything spoiled or lost; **Goods arrived** reads a supplier receipt photo into rows (product, quantity, unit price) to check and save. Sales are worked out as `stock at last count + deliveries − stock now − losses`, scaled to a month, and replace the owner's typed estimate. A count higher than expected is flagged as a probable unrecorded delivery.

**Shop page for customers:** in My shop → "My shop online", the owner adds a phone number (WhatsApp), location and opening hours, then taps **Share my shop page**. The app builds a link that holds the in-stock products, prices and contact details (compressed into the link itself, no server). Customers who open it see the products with **Call**, **WhatsApp** and per-product **Ask** buttons. Owners share it on WhatsApp, their status or Facebook.

**Login:** the first time, the owner creates their shop (name, shop name, optional phone) and chooses a 4-number PIN. After that the app opens with a big number pad. The PIN is kept only as a salted SHA-256 hash on the phone; 5 wrong tries means a 30-second wait. "Try the sample shop" opens a demo without a PIN. This is a lock for one phone, not an online account.

To add a product, owners can **take a photo** of the product, price tag or supplier receipt. The app reads it (OCR) and fills in the name, price, type and picture for them to check. On GitHub Pages this uses [Tesseract.js](https://github.com/naptha/tesseract.js) in the browser; on claude.ai it asks Claude to read the photo.

Every piece of advice has a 🔊 button that reads it aloud. Owners add products with a simple form (no spreadsheet needed), and can pick their country's money from 28 African currencies, grouped by region (₦ naira, GH₵ cedi, CFA franc, KSh, USh, TSh, R rand, E£ and more). While the sample shop is showing, its prices convert roughly to the chosen money.
Everything runs in the browser; data stays on the owner's phone.

- **Live site:** served by GitHub Pages from `index.html`.
- **Run locally:** `powershell -ExecutionPolicy Bypass -File serve.ps1`, then open http://localhost:8765
