# Architecture and Engineering Decisions

## Proposed baseline
- Next.js + TypeScript.
- Static/server-rendered tool landing pages; client components for interactive tools.
- Tailwind CSS and shared design tokens.
- Unit tests for transformation logic; browser end-to-end tests for critical flows.
- Hosting decision follows audit of current Orion13; do not assume migration.
- Retain current DNS/CDN unless audit identifies a concrete need.

## Suggested repository structure
```text
orion13tools/
├── app/
│   ├── page.tsx
│   ├── tools/
│   ├── categories/
│   ├── privacy/
│   └── about/
├── components/{layout,tools,ads,seo}/
├── lib/{analytics,validation,tools}/
├── public/
├── tests/
├── docs/
├── .github/workflows/
├── README.md
└── package.json
```

## Browser-first processing
Prefer client-side processing for image resizing/compression, text utilities, calculators, QR generation and developer utilities. For PDF operations, choose maintained libraries and benchmark memory on low-end phones.

If server processing is necessary: use HTTPS; enforce type/size limits; store temporary files outside public roots; delete them under a documented retention policy; avoid predictable public URLs; never send file contents to analytics.

## Performance
Keep homepage/category pages lightweight; lazy-load heavy tool libraries on their route; avoid loading all libraries on every page; optimize images/fonts; cache static assets with content hashes; minimize hydration; measure Core Web Vitals on real mobile devices.

## Security
Keep dependencies patched; treat uploads as untrusted; avoid unsafe HTML; use a restrictive CSP compatible with required ad scripts; protect secrets in deployment variables; rate-limit server endpoints; review third-party scripts.

## Decisions still required
1. Current production stack and integrate/replace decision.
2. Supported browsers and minimum device capability.
3. Analytics provider and consent approach.
4. Ad provider and approved formats.
5. Whether any PDF operation requires server processing.
