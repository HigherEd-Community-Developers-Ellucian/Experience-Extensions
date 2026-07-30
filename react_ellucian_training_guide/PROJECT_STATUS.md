# Project Status

## Current Phase

Phase 7: Final assembly.

## Completed This Pass

- Evaluated the React and Ellucian Experience training manual brief against the current repository.
- Applied the repository's Ellucian Experience learning and documentation standards.
- Converted the generated sample extension into a training guide extension shell.
- Created a card that acts as a compact index to the guide.
- Created an Experience page reader backed by structured local training content.
- Added Markdown source structure, chapter placeholders, appendices, diagrams, examples, and validation/build scripts.
- Installed npm dependencies and generated `package-lock.json`.
- Ran documentation validation, example syntax validation, lint, and a development build successfully.
- Expanded the TypeScript foundations, React fundamentals, and React hooks chapters into substantive instructional drafts.
- Added companion source examples for TypeScript data modeling, React list rendering, and a custom hook.
- Updated the Experience page reader content to include TypeScript and hooks as first-class chapters.
- Added `examples/tsconfig.json`, TypeScript as a dev dependency, and TypeScript/TSX validation through `npm run examples:validate`.
- Drafted the component design chapter and added a validated `LessonStatePanel` companion example.
- Regenerated `output/react-ellucian-training-manual.md`.
- Reworked the Experience page content path so `book/*.md` generates `src/data/manualContent.generated.js`.
- Updated the card and page to use generated Markdown-derived content instead of hand-maintained summaries.
- Expanded generated page content to include appendices as well as chapters.
- Added in-app rendering for Markdown tables, links, inline code, and bold text.
- Grouped the Experience page navigation into Chapters and Appendices.
- Drafted the Phase 3 state and data flow, routing and navigation, and API integration chapters.
- Added validated companion examples for derived state, chapter route helpers, and API DTO mapping.
- Added `docs/data-strategy.md` to document the repository data contract.
- Verified current official Material UI, PATH, and Ellucian developer sample sources for Phase 4.
- Drafted Phase 4 chapters for Material UI, PATH Design System, Ellucian Experience overview, project anatomy, and building a first card.
- Documented that current public PATH is 8.6.0 while this repository installs `@ellucian/react-design-system` 8.2.2 and `@ellucian/ds-icons` 5.2.1.
- Drafted the remaining Phase 4 authentication/security and Ellucian/institutional API chapters.
- Grounded security guidance in OWASP API Security Top 10 2023, IETF RFC 9700, and NIST SP 800-63-4.
- Kept local authentication, authorization, provider ownership, tenant, deployment, and support behavior marked as institution-specific input.
- Drafted Phase 5 project evaluation, feature prioritization, testing, debugging/troubleshooting, Git/code review, deployment/release, and monitoring/maintenance chapters.
- Expanded the test plan, pull request, deployment, production readiness, feature inventory, project intake, and ownership/maintenance appendices into usable working templates.
- Drafted Phase 6 capstone and continuing education chapters.
- Expanded the capstone rubric, glossary, and technical design template.
- Expanded the remaining appendix templates and checklists into usable review, risk, accessibility, API, scope, stakeholder, troubleshooting, and post-deployment artifacts.
- Added an unresolved placeholders appendix so institution-specific inputs are visible inside the Experience page reader.

## In Progress

- Drafting the complete manual content.
- Keeping `book/*.md` synchronized into `src/data/manualContent.generated.js` for the in-app reader.
- Preparing final assembly checks for the Experience page deliverable.
- Keeping the generated page content synchronized with Markdown through `npm run content:sync` or `npm run docs:build`.

## Open Questions

- Should the manual eventually load rendered Markdown directly, or should the Experience page keep curated structured content for the best in-app reading experience?
- Which institution name should replace the placeholder publisher value in `extension.js`?
- Should unresolved institution-specific items remain as training prompts, or should a local owner replace them before distribution?

## Institution-Specific Information Needed

- Experience tenants and live-reload policy.
- Extension token request, renewal, and storage process.
- Local deployment approvals and rollback practice.
- Local API catalog, authentication model, and data-owner contacts.
- Accessibility, security, privacy, and operational support requirements.

## Known Build Issues

- `npm install` reported 20 vulnerabilities: 1 low, 4 moderate, and 15 high. These are not yet remediated.
- The in-app Markdown renderer is intentionally simple. It supports headings, paragraphs, unordered lists, ordered lists, block quotes, fenced code blocks, tables, links, inline code, and bold text, but does not yet support every Markdown feature.
- Current public PATH documentation and this repository's installed PATH package versions differ; examples must be checked against the installed package before being treated as build-ready.

## Last Successful Builds

| Output | Date | Notes |
| --- | --- | --- |
| Combined Markdown | 2026-07-30 | `npm run docs:build` wrote `output/react-ellucian-training-manual.md`. |
| Experience page content | 2026-07-30 | `npm run docs:build` regenerated `src/data/manualContent.generated.js`. |

## Last Successful Validation

| Command | Date | Result |
| --- | --- | --- |
| `npm run docs:validate` | 2026-07-30 | Passed. |
| `npm run examples:validate` | 2026-07-30 | Passed. |
| `npm run lint` | 2026-07-30 | Passed. |
| `npm run build-dev` | 2026-07-30 | Passed. |
| `git diff --check` | 2026-07-30 | Passed. |
