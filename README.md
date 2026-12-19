# Orion13 Tools — Product & Development Blueprint

**Promise:** Free tools. Instant answers.  
**Domain:** orion13.us  
**Audience:** Worldwide  
**Business model:** Advertising-supported, no mandatory accounts.  
**Ambition:** 10,000–50,000 daily visitors (long-term target, not a forecast).

## Product vision
Orion13 Tools is a fast, mobile-first collection of practical browser-based utilities. Visitors arrive from search, complete a task quickly, and leave with a useful result. Win through quality, speed, privacy and useful search landing pages—not hundreds of thin tools.

### Principles
- Free core functionality; no forced registration.
- Mobile, tablet and desktop support.
- Prefer local/browser processing for user files.
- Explain file handling and privacy clearly.
- Accessible controls, keyboard support and readable errors.
- No deceptive buttons, fake downloads or intrusive ads.
- Every tool must work before its page is indexed or promoted.

## Goals and non-goals
Goals: launch 10 tools, expand to 20; create dedicated indexable pages; measure search and usage; monetize with policy-compliant ads; build a repeatable research/build/test process.
Non-goals for v1: accounts, social features, subscriptions, marketplace, unnecessary AI costs, large backend for browser-capable tasks, or guaranteed traffic/revenue.

## Initial catalogue
**Wave A:** image compressor, merge PDF, compress PDF, image to PDF, QR generator, word counter, JSON formatter/validator, image resizer, age calculator, percentage calculator.

**Wave B:** split PDF, JPG to PNG, PNG to JPG, password generator, Base64 encoder/decoder, URL encoder/decoder, text case converter, date calculator, color picker, favicon generator.

Each tool needs clear inputs/outputs, validation, error states, mobile behavior, privacy note, instructions and tests.

## Visitor journey
1. Land on a tool page from search, social or direct link.
2. Understand the task immediately.
3. Use the tool without registration.
4. Copy or download the result.
5. Find concise instructions, FAQs and relevant related tools.
6. Aggregate analytics record usage events, never file contents.

## Recommended technical direction
- Next.js + TypeScript, App Router.
- Static/server-rendered landing pages; client components for interactive tools.
- Tailwind CSS and shared design tokens.
- Browser APIs and maintained libraries for client-side processing.
- Minimal server endpoints only when necessary.
- Retain current hosting/DNS unless audit identifies a reason to change.
- GitHub Actions for lint, typecheck, tests and build.

**Do not migrate the live Orion13 site blindly.** Audit its stack, deployment, DNS, ad tags and analytics first. Decide whether to replace it or integrate a /tools section. Keep the current site deployable with a rollback plan.

## Process roadmap
| Process | Deliverable | Exit condition |
|---|---|---|
| 0. Project setup | Repo, docs, tracking | Main branch and docs exist |
| 1. Existing-site audit | Stack/deployment/ad inventory | Integration decision documented |
| 2. Demand research | Keyword/competitor evidence | First 10 prioritized |
| 3. Product specs | Tool briefs and acceptance criteria | Every tool testable |
| 4. Design system | Responsive shell/components | Mobile and desktop approved |
| 5. Engineering foundation | App, routing, CI | Clean checks/build |
| 6. Tool implementation | First 10 working tools | Acceptance tests pass |
| 7. SEO/content | Metadata, sitemap, FAQs | Crawlable, technically valid |
| 8. Privacy/security | Data-flow and upload review | No critical issue |
| 9. Analytics | Events and dashboards | Funnel verified |
| 10. Advertising | Approved placements | Ads don't obstruct or mislead |
| 11. QA/performance | Device/accessibility/CWV tests | Critical defects fixed |
| 12. Soft launch | Public release | Errors monitored |
| 13. Growth iteration | Search/usage review | Backlog updated from evidence |

See [the detailed roadmap](docs/ROADMAP.md).

## SEO strategy
Give every tool a stable URL and unique title/description. Match one clear task and search intent. Include original instructions, examples, limitations and FAQs. Add useful internal links, sitemap, robots.txt and canonicals. Use structured data only when the page visibly qualifies. Monitor Google Search Console. Avoid doorway pages, keyword stuffing, copied descriptions and mass-generated low-value pages. SEO is long-term, not instant.

## Advertising strategy
Ads are secondary to task completion. Start with a restrained responsive placement. Add more only after measuring viewability and task completion. Never disguise ads as tool controls/downloads or obstruct mobile workflows. Review provider policies and regional consent/privacy requirements. Measure RPM alongside tool success and return visits.

## Analytics
Events: tool_view, tool_start, tool_success, tool_error, result_download, result_copy, related_tool_click.
Measures: organic clicks/impressions, visitors by country/device/source, completion/error rates, time to result, returning visitors, Core Web Vitals and ad RPM. Never send file contents, images, passwords or private text to analytics.

## Definition of done
A tool is ready only when its workflow works on mobile and desktop; validation and understandable errors exist; empty/invalid/large inputs are tested; keyboard/screen-reader basics are addressed; privacy is documented; output works; useful SEO content exists; analytics contains no user data; and no critical security, performance or accessibility issue remains.

## Risks
- Competition: differentiate through execution and usability.
- Thin SEO: require original useful content.
- Ad volatility: keep costs low and diversify traffic sources.
- File privacy: prefer local processing and document server transfers.
- Malicious uploads: validate and isolate.
- Policy violations: review ad placements.
- Traffic spikes: cache static assets and load-test server endpoints.
- Scope creep: ship in waves.

## First action
Complete Process 0 and Process 1: establish the project and inspect the current Orion13 website. Do not change production until the audit and deployment plan are reviewed.


## Publishing

The application is configured for a static GitHub Pages deployment at `https://michaellubega.github.io/orion13tools/`. The deployment workflow runs the production dependency audit, lint, TypeScript checks and static production build before publishing the `out/` directory.
