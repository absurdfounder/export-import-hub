# Netlify-ready Official Trade Query App

This package is ready to deploy on Netlify without converting the backend yourself.

## What is included
- `index.html` static frontend
- `netlify/functions/*.js` serverless backend endpoints
- `netlify.toml` redirects `/api/*` to the functions
- `data/sampleRows.json` bundled sample trade dataset

## Deploy on Netlify
1. Upload this folder to a Git repo.
2. Import the repo into Netlify.
3. Keep the default settings.
4. Deploy.

Netlify will use:
- publish directory: `.`
- functions directory: `netlify/functions`

## Local development
```bash
npm install
npx netlify dev
```
Then open the local URL Netlify prints.

## Available endpoints
- `/api/trade/search`
- `/api/trade/trend`
- `/api/trade/top-partners`
- `/api/metadata/hs-codes`

## Important
This ships with sample data so it works immediately after deploy.
The next step is replacing `data/sampleRows.json` and the function logic with live official-source ingestion.
