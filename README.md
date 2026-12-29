# ORDERFLOW LAB — Mobile PWA V1.1

Mobile-first personal orderflow trading journal built with Next.js, React, TypeScript and Recharts.

## Included
- Installable PWA manifest, app icon and service worker shell cache
- iPhone-first dark interface with safe-area support and bottom navigation
- Multi-account workspace
- Dashboard metrics: net P&L, win rate, profit factor, expectancy and equity curve
- Trade entry form with account, instrument, direction, setup, entry/exit/stop, risk, fees, MAE and MFE
- Local device persistence for trades and accounts
- CSV import and export
- Setup performance and manual excursion summaries

## Run locally
```bash
npm install
npm run dev
```

Open the local URL in a browser. For iPhone installation, deploy to HTTPS, open the URL in Safari, tap Share, then Add to Home Screen.

## Important limitations of this starter
- Data is stored in browser localStorage on this device. There is no cloud sync, authentication, Supabase database, or cross-device backup yet.
- Starter records are illustrative demo data and should be deleted/replaced before using performance statistics.
- CSV import currently expects this app's exported column layout; broker-specific import mapping is a later step.
- P&L estimate assumes MNQ = $2/point and NQ = $20/point, multiplied by quantity. Verify instrument, contract multiplier, fees and fills before relying on calculations.
- The service worker caches the app shell and previously visited same-origin GET resources; it is not a full offline data-sync engine.

## Production next steps
1. Add Supabase Auth, PostgreSQL, row-level security and cloud storage.
2. Add explicit execution/fill grouping and partial exits.
3. Add orderflow observation records with pre-entry/post-entry timestamps.
4. Add robust CSV mapping, duplicate detection and validation.
5. Add statistically sound segmentation and confidence/sample-size warnings.
