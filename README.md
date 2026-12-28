# Tejas Parjane — Portfolio

Static Next.js portfolio positioning Tejas as an Applied AI Engineer building AI agents, intelligent applications, and decision systems for business workflows.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Verify and export

```bash
npm run lint
npm run build
```

The production build exports static files to `out/`, including pre-rendered project case studies. To deploy on Vercel, import this repository with the Next.js framework preset and leave the build command as `npm run build`; Next.js generates the static export as part of the build.

## Content

- `src/data/site.ts`: project details, evidence, status, skills, and shared site content.
- `app/page.tsx`: portfolio home page.
- `app/projects/[slug]/page.tsx`: statically generated project case studies.

Project claims and limitations are kept explicit. RevenueOps Agent uses seeded demo data and mock integrations by default; its demo is not represented as production verification. JaheeraTech is labelled in development.
