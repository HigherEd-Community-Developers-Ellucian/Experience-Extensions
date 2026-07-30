# React and Ellucian Experience Training Guide

This repository contains an Ellucian Experience extension whose card acts as a table of contents and whose page hosts a self-paced training manual for React and Ellucian Experience development.

The Markdown files in `book/` are the system of record. The Experience page in `src/page/Home.jsx` is the in-app reading surface, and `src/data/manualContent.generated.js` is generated from the Markdown chapters and appendices for that page.

## Author

Lyle Henderson

## AI Assistance Disclosure

Portions of this guide were drafted, reviewed, or refined with assistance from ChatGPT by OpenAI. All content was reviewed and edited by Lyle Henderson, who is responsible for the final material.

Suggested citation for the AI tool when a formal citation is needed:

OpenAI. (2026). ChatGPT [Large language model]. https://chat.openai.com/

## License, Warranty, and Liability

Copyright (C) 2026 Lyle Henderson.

This project is distributed under the GNU General Public License version 3 or later. See the repository `LICENSE` file for the full license terms.

This material is provided for developer education and community learning. It is not official Ellucian documentation, legal advice, security advice, or a production deployment procedure. Even when shared in a private community, treat the repository as public-facing: do not add secrets, private tenant details, confidential institutional procedures, regulated data, or credentials.

The software, examples, documentation, and generated training content are provided "as is", without warranty of any kind. To the fullest extent permitted by applicable law, the author and contributors are not liable for damages or losses arising from use of this material. Before using any example or procedure in a real Ellucian Experience environment, verify it against current official documentation, local policy, security requirements, accessibility requirements, and the target tenant configuration.

## Current State

This is an early artifact pass, not the finished manual. The first chapter set is started, the chapter inventory exists, and the app shell has been converted from the generated sample to a training guide index/page.

See `PROJECT_STATUS.md` and `TASKS.md` before continuing.

## Repository Layout

| Path | Purpose |
| --- | --- |
| `book/` | Markdown source chapters and appendices. |
| `examples/` | Runnable or checkable companion examples used by chapters. |
| `assets/diagrams/` | Editable Mermaid diagrams. |
| `src/cards/TrainingGuideCard.jsx` | Compact Experience card index. |
| `src/page/Home.jsx` | Experience page reader for the training guide. |
| `scripts/build-manual.ps1` | Regenerates page content and concatenates Markdown into a support artifact. |
| `scripts/sync-manual-page-content.ps1` | Converts `book/*.md` into page-renderable content. |
| `scripts/validate-docs.ps1` | Checks required manual files and local Markdown links. |
| `scripts/validate-code-samples.ps1` | Runs syntax checks for JavaScript examples. |

## Useful Commands

```powershell
npm run docs:validate
npm run docs:build
npm run content:sync
npm run examples:validate
npm run lint
npm run build-dev
```

`npm run lint` and `npm run build-dev` require dependencies to be installed first. This checkout includes `package-lock.json`, but does not include `node_modules`.

## Institution-Specific Inputs Still Needed

- Approved Experience test and production tenants.
- Extension upload token request and rotation process.
- Local authentication and authorization expectations.
- Approved institutional APIs and support contacts.
- Deployment approval, rollback, and post-deployment validation process.
