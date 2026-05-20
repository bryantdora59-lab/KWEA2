# Knoxville Utility Costs Dashboard

A Next.js app showing utility costs across Knoxville, TN ZIP codes from 2024 to present.

## Features

- **16 Knox County ZIP codes** with avg monthly electric, gas, water & wastewater costs
- **Filter by area type** (Urban, Suburban, Affluent, Rural, etc.)
- **Sort** by highest/lowest total, electric, or ZIP code
- **Search** by ZIP or neighborhood name
- **Trend chart** (Jan 2024 – Dec 2025) with area & bar views
- **ZIP detail panel** with full breakdown, % share, and 6-month mini trend
- **Live EIA data** — fetches real Tennessee residential electricity rates from the free EIA Open Data API (no key required for this endpoint)
- Fully responsive, dark-themed design

## Data Sources

| Source | What's used | Cost |
|---|---|---|
| KUB (kub.org) | Published residential rate schedules 2024–2025 | Free |
| EIA Open Data API v2 | TN residential electricity price/kWh monthly | Free, no API key |
| Census / EIA microdata | ZIP-level usage modifiers (housing vintage, density) | Free |

ZIP code monthly estimates use real KUB rates applied to household usage adjusted for area characteristics (housing age, type, size, income).

## Project Structure

```
knoxville-utilities/
├── lib/
│   └── data.js              # All ZIP data, KUB rates, monthly history
├── pages/
│   ├── _app.js
│   ├── index.js             # Main dashboard page
│   └── api/
│       └── eia.js           # EIA API proxy route
├── components/
│   ├── ZipCard.js           # Individual ZIP code card
│   ├── ZipDetailPanel.js    # Expanded detail sidebar
│   └── TrendChart.js        # Recharts monthly trend
├── styles/
│   └── globals.css          # CSS variables, base styles
├── vercel.json
├── next.config.js
├── tailwind.config.js
└── package.json
```

## Local Development

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Deploy to Vercel

### Option 1: Vercel CLI (fastest)
```bash
npm i -g vercel
vercel
# Follow prompts — it auto-detects Next.js
```

### Option 2: GitHub + Vercel dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repo
4. Framework preset auto-detects as **Next.js**
5. Click **Deploy** — done in ~60 seconds

No environment variables required. The EIA API endpoint used here is public and free.

## Updating Data

- **ZIP cost estimates**: edit `lib/data.js` → `ZIP_CODES` array
- **Monthly history**: edit `lib/data.js` → `MONTHLY_HISTORY` array
- **KUB rates**: update `KUB_RATES` in `lib/data.js` when KUB publishes new rates
- **EIA live data**: automatically fetched on each page load via `/api/eia`

## Adding More ZIPs

Add entries to the `ZIP_CODES` array in `lib/data.js`:

```js
{
  zip: '37849',
  neighborhood: 'Powell',
  type: 'Suburban',
  avgElectric: 145,
  avgGas: 71,
  avgWater: 63,
  avgWastewater: 54,
  housingType: 'Single-family',
  modifier: 1.15,
  trend: [138, 141, 143, 145, 147, 145],  // 6 recent months
  lat: 36.0312,
  lng: -84.0234,
}
```
