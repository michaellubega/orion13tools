# Orion13 Tools — Step-by-Step Build Roadmap

Work sequentially. Do not mark a process complete until its exit condition is met.

## Process 0 — Project and repository setup
1. Create repository and add blueprint, issue templates and project board.
2. Establish main branch and development workflow.
3. Add labels: research, design, frontend, tool, seo, privacy, qa, release, bug.
4. Add contribution guide and decision log.
**Exit:** repository is accessible, docs committed and work can be tracked.

## Process 1 — Audit current Orion13
1. Inspect orion13.us on desktop and mobile.
2. Identify framework, routes, build commands and deployment method.
3. Record DNS/CDN, analytics, Monetag tags and verification tags.
4. Check metadata, sitemap, robots.txt and Search Console.
5. Record performance and accessibility baselines.
6. Decide full replacement, /tools section or staged migration.
7. Keep current site deployable and document rollback.
**Exit:** architecture decision approved before production changes.

## Process 2 — Demand and competitor research
For each candidate: define job-to-be-done; research search suggestions and keyword data; review competing pages; estimate effort, compatibility and privacy risk; score demand, usefulness, competition, effort and monetization suitability. Select first 10 based on evidence.
**Exit:** prioritized list with evidence, not guesses.

## Process 3 — Tool specifications
For each tool document user problem/search intent, inputs/formats/limits, outputs, processing location, privacy/data flow, loading/success/empty/invalid/failure states, mobile/accessibility requirements, analytics, SEO copy and acceptance tests.
**Exit:** every launch tool has an approved, testable brief. Use [tool specification template](TOOL_SPEC_TEMPLATE.md).

## Process 4 — Design system and UX
1. Define colors, typography, spacing, radii and elevation.
2. Design header, search, categories, tool cards and footer.
3. Design tool page: title, explanation, input, result, instructions, FAQs and related tools.
4. Define loading, error, success and empty states.
5. Review 360px mobile, tablet and desktop.
6. Check contrast, focus, touch targets and keyboard flow.
**Exit:** reusable responsive components approved.

## Process 5 — Engineering foundation
1. Scaffold Next.js + TypeScript (or document approved alternative).
2. Add lint, formatting, type checks and test framework.
3. Set up routes, shared layout, metadata helpers and error boundaries.
4. Add reusable file input, drag/drop, progress and result components.
5. Add CI for lint, typecheck, tests and production build.
6. Document environment variables; never commit secrets.
7. Add dependency update and vulnerability review.
**Exit:** clean CI run and deployable empty shell.

## Process 6 — Build tools in waves
For each tool: implement core logic; validate inputs; prefer safe browser processing; add progress; add copy/download/reset; test real and edge inputs; test mobile and two browser engines; add original page content and metadata; verify analytics contains no user input; review performance and privacy.
**Exit:** all wave-A tools pass definition of done before wave B.

## Process 7 — SEO and content
Create unique task-focused pages; add metadata, canonical URLs and social previews; generate sitemap and robots.txt; add useful internal links; validate eligible structured data; connect Search Console and submit sitemap; monitor index coverage and queries.
**Exit:** no accidental noindex, broken canonical or sitemap errors.

## Process 8 — Privacy and security
Map data flows; prefer local processing; define retention/deletion if server processing is needed; validate MIME/type/size/content; use safe maintained parsers; keep uploads private; avoid logging user data; publish privacy notice; review cookies, consent and regional obligations.
**Exit:** documented review with no unresolved critical issue.

## Process 9 — Analytics
Choose privacy-conscious analytics; configure page views and tool events; exclude user input and file names; build acquisition/completion/error/return reports; verify in staging.
**Exit:** identify which tools attract visitors and which work well.

## Process 10 — Advertising
Review current provider policies; start with few clearly separated placements; never imitate tool/download controls; do not cover controls or disrupt mobile; test speed and completion with ads; monitor policy notices, invalid traffic and RPM.
**Exit:** placements eligible/approved and not materially harming usability.

## Process 11 — QA and performance
Test browsers and screen sizes; empty/corrupt/large inputs; keyboard-only operation; contrast and accessible errors; Core Web Vitals and bundle size; optimize assets/scripts; run security and dependency checks.
**Exit:** no release-blocking defects; baseline recorded.

## Process 12 — Soft launch
Deploy staging; smoke-test and verify analytics; deploy production after approval; monitor errors, uptime, traffic and ad behavior; collect feedback; retain rollback steps.
**Exit:** stable release without critical incidents.

## Process 13 — Growth iteration
**Weekly:** review Search Console queries/indexing, tool starts/successes/errors, fix friction, improve pages with impressions but weak CTR, expand categories with evidence.
**Monthly:** review traffic by geography/device/source, ad RPM and policy status, reprioritize backlog and publish release notes.
**Exit:** every new tool/change is justified by user evidence.
