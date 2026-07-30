# 14. Experience Project Anatomy

## Purpose

An Experience extension repository has several layers: package metadata, extension metadata, card source, page source, build configuration, scripts, environment files, documentation, examples, and generated output. A developer should be able to locate each layer before changing behavior.

## Learning Objectives

After this chapter, the learner should be able to:

- Locate extension metadata, card source, page source, package scripts, environment samples, and build configuration.
- Explain how `extension.js`, `package.json`, and `webpack.config.js` work together.
- Identify which generated scaffold text has been replaced by project-specific documentation.
- Explain how Markdown content reaches the Experience page.

## Repository Root

The root contains the files that define the project:

- `package.json` defines scripts, dependencies, development dependencies, engines, and package-manager policy.
- `extension.js` defines extension metadata, card metadata, and the page source.
- `webpack.config.js` delegates Experience build configuration to `webpackConfigBuilder`.
- `.env` and `sample.env` support local configuration, but secrets must not be committed.
- `readme.md`, `PROJECT_STATUS.md`, and `TASKS.md` tell the next contributor where the project stands.

## Extension Metadata

`extension.js` is the front door for Experience metadata. It defines the extension name, publisher, card list, card type, card source, card title, card description, page route, and page source.

Do not casually rename extension or card identifiers after a card has been distributed. Identifier changes can affect setup, configuration, and existing assignments.

## Card Source

The card lives at `src/cards/TrainingGuideCard.jsx`. It imports generated manual chapter metadata and renders a compact index. It does not duplicate the full manual content.

## Page Source

The page entry is `src/page/router.jsx`. It sets up `BrowserRouter` with the Experience-provided base path and routes to `src/page/Home.jsx`. The page reader imports generated manual content and renders chapters and appendices.

## Generated Manual Content

The Markdown source lives in `book/`. The sync script `scripts/sync-manual-page-content.ps1` converts chapter and appendix Markdown into `src/data/manualContent.generated.js`. That generated file feeds the page UI. `npm run docs:build` runs the sync step before creating `output/react-ellucian-training-manual.md`.

This means contributors should edit Markdown first, then regenerate.

## Build Configuration

`webpack.config.js` reads `package.json` and `extension.js`, then calls `webpackConfigBuilder` from `@ellucian/experience-extension`. Local project code should avoid unnecessary custom webpack changes unless a real build requirement appears.

## Environment Files

Use `sample.env` to document variable names and `.env` for local values. Do not commit tokens. Follow the shared Experience environment standard where applicable.

> **Institution-specific input required:** Document approved shared environment file location, tenant names, token request process, and setup ownership.

## Common Mistakes

Avoid editing generated files by hand. Avoid changing `extension.js` identifiers without understanding setup impact. Avoid adding a new source path without updating metadata. Avoid using repository scripts from memory instead of checking `package.json`.

## Recommended Practices

Start with `package.json`, `extension.js`, and the relevant source file. Edit Markdown as the manual source of truth. Run `npm run content:sync`, `npm run docs:validate`, `npm run lint`, and `npm run build-dev` for UI-affecting manual changes.

## Hands-On Exercise

Trace one sentence from `book/07-component-design.md` to the rendered Experience page. Identify the Markdown file, generated content file, page component, and build command involved.

## Review Questions

1. Which file defines the card source path?
2. Which command regenerates page content from Markdown?
3. Why should generated content not be edited directly?
4. What does `webpack.config.js` delegate to the Experience SDK package?
