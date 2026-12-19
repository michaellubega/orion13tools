# Foundation test plan

## Automated checks
- ESLint completes without errors.
- TypeScript strict type check completes without errors.
- Next.js production build completes.
- Static generation includes the home page, tool directory and all catalogue detail routes.

## Manual smoke checks
- Header links navigate to the expected sections and pages.
- Search filters tools by name, description and category.
- Search with no matches shows a useful empty state.
- Every catalogue item opens its matching detail route.
- Unknown tool slugs return a not-found page.
- Layout is usable at 360px, 390px, 768px and desktop widths.
- Keyboard focus remains visible and controls have accessible labels.
- Reduced-motion preference is respected.

## Release gate
Do not merge or deploy until all automated checks pass and manual smoke checks have been performed. Tool detail pages are intentionally labelled as coming soon until the actual tool is implemented and verified.
