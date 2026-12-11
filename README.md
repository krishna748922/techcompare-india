# TechCompare India

A responsive electronics discovery and comparison MVP built with Next.js, TypeScript and Tailwind CSS.

## Current MVP
- Responsive product catalogue for laptops, mobiles, accessories and storage
- Search across products, brands, categories and specifications
- Category, maximum-budget and sorting filters
- Select up to three products for side-by-side specification comparison
- Comparison rows are generated from each product's actual specification labels
- Indicative demo prices are explicitly labelled; they are not live retailer offers

## Important launch requirements
This preview does not connect to live retailer feeds, product APIs, accounts, alerts or affiliate programmes. Do not treat demo prices or ratings as current verified offers. Before monetisation, obtain affiliate programme approval and use authorised product feeds or retailer APIs. Display source and last-updated timestamps for live offers.

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
```

## Deployment
Push to `main` to trigger the GitHub Pages workflow. The site is configured as a static export.
