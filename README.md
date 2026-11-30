# Sell Surplus — prototype

A simple phone app for small shops in Africa. It tells the owner, in plain words:

- what to **buy more** of, what to **buy less** of and what to **stop buying**
- which **prices** can go up a little
- where goods are **spoiled or lost**
- what to **ask suppliers**

To add a product, owners can **take a photo** of the product, price tag or supplier receipt. The app reads it (OCR) and fills in the name, price, type and picture for them to check. On GitHub Pages this uses [Tesseract.js](https://github.com/naptha/tesseract.js) in the browser; on claude.ai it asks Claude to read the photo.

Every piece of advice has a 🔊 button that reads it aloud. Owners add products with a simple form (no spreadsheet needed), and can pick their country's money from 28 African currencies, grouped by region (₦ naira, GH₵ cedi, CFA franc, KSh, USh, TSh, R rand, E£ and more). While the sample shop is showing, its prices convert roughly to the chosen money.
Everything runs in the browser; data stays on the owner's phone.

- **Live site:** served by GitHub Pages from `index.html`.
- **Run locally:** `powershell -ExecutionPolicy Bypass -File serve.ps1`, then open http://localhost:8765
