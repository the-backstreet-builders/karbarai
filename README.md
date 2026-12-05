# কারবার এআই (KarbarAI)

**বাংলায় বলুন, হিসাব লেখা হবে। কী কিনবেন, কখন, কতটা, সেটাও জানাবে।**
*Say your sales in Bangla. KarbarAI keeps the stock and tells you what to buy, when and how much.*

Team: **The Backstreet Builders** · Aethermind 2026 (BUCC, BRAC University) · Category 2.3 Daily Goods (FMCG) and Retail

## Round 1 status notice

This folder contains **only a static, client-side frontend prototype**:

- No backend server, no database or SQL schema, no `.env` files.
- No external AI or LLM calls, no `fetch()` or XHR, no Python or ML scripts, no microphone access.
- Voice entry, khata scan, restock basket, baki ledger, CSV export and offline queue are all **simulated in the browser** from `src/data/mock.js`.
- Backend, database and AI code will be added only after **December 11, 2026, 12:00 PM**, as the rulebook allows.

All shop, customer and distributor figures are **illustrative demo data** (labelled "নমুনা ডেটা" in the app). They are not field-interview results.

## Design

- 100% Bangla UI with Bangla digits. A hidden English toggle (ডেমো সেটিং) exists only for judges.
- Soft ivory canvas, one emerald brand colour, amber reserved for the key action (the mic, order and offer buttons).
- Big rounded buttons (60px+), 28px+ card radius, thumb-first bottom navigation (হিসাব, মাল, কেনাকাটা, বাকি).
- "আরও" menu: খাতার ছবি, শীট ডাউনলোড, রিপোর্ট ও স্কোরকার্ড, ঈদ-রমজান পরিকল্পনা, ঋণ যোগ্যতা, ডিস্ট্রিবিউটর ভিউ, ডেমো সেটিং.
- "অক্ষর বড় করুন" bigger-text switch for older users.

## Run it

```bash
npm install
npm run dev      # local preview
npm run build    # static files in dist/, ready for Vercel, Netlify or GitHub Pages
```

`vite.config.js` uses `base: "./"`, so the build works from any sub-path. Fonts are self-hosted (no CDN needed).

## What to try (ডেমো সেটিং → চার ধাপে ঘুরে দেখুন)

1. **Voice sale:** tap a Bangla phrase on হিসাব, confirm or edit the receipt, watch profit, stock and baki update.
2. **Restock planner:** on কেনাকাটা move the cash slider (৳২,০০০ to ৳১২,০০০) and read the reason for each item.
3. **Baki:** on বাকি tap `জমা নিন` and record a payment.
4. **Distributor view:** আরও → ডিস্ট্রিবিউটর ভিউ for the urgency table and van load.

## UN SDG alignment

Target 8.3 (MSME growth and formalization, headline), Target 12.3 (retail waste) and Target 8.10 (access to financial services).

## AI tools, external APIs and open-source disclosure (Rulebook Section 7.2)

**AI tools used to build this prototype**

- **Google Antigravity (Claude & Gemini models):** generated and verified the React code, design system, and Bangla copy of this folder from prompts and a design interview with the team. The team reviews and is responsible for the final submission.
- The logo is supplied by the team (`logo.jpeg`). The in-app logo is a hand-drawn inline SVG recreation. No AI-generated raster images are used here.

**External AI APIs called at runtime:** none.

**Open-source libraries (bundled at build time)**

- React 18, Vite 5, Tailwind CSS 3 (MIT)
- lucide-react icons (ISC)
- Noto Sans Bengali via `@fontsource/noto-sans-bengali` (SIL Open Font License)

**Browser built-ins:** Blob download for CSV, optional on-device Web Speech Synthesis for the daily summary (no network call), `localStorage` for text-size and language preference only.

## License

MIT. See `LICENSE`.
