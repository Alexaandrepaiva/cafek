# cafek

Web app foundation for:
- analyzing investment reports
- calculating company valuation
- projecting best investment opportunities by strategy and scenario

## Stack

- Next.js (App Router + TypeScript)
- Tailwind CSS v4
- Neon (`@neondatabase/serverless`)

## Getting Started

1. Use Node 20+:

```bash
node -v
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment:

```bash
cp .env.example .env.local
# then set your real Neon DATABASE_URL
```

4. Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Neon quick check

After setting `DATABASE_URL`, test:

```bash
curl http://localhost:3000/api/db/ping
```

Expected response:

```json
{
  "ok": true,
  "now": "..."
}
```

## Scripts

- `npm run dev` - local development
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - lint checks

## Roadmap (initial)

- Report ingestion (PDF/text + metadata extraction)
- Valuation models (DCF, multiples, sensitivity)
- Strategy engine (risk profile + scenario ranking)
- Portfolio recommendation with explainability
