# 15. Building a First Card

## Purpose

A first Experience card should be useful, compact, accessible, and intentionally scoped. It should answer a small dashboard-level question or open a page for deeper work. This chapter walks through the thinking behind a first card using the training guide card as the working example.

## Learning Objectives

After this chapter, the learner should be able to:

- Define the card's user job before coding.
- Keep the card compact.
- Use the page for deeper workflows.
- Render loading, empty, and error states when the card depends on data.
- Update extension metadata and source paths consistently.

## Step 1: Define the Card Job

Start with a single sentence: "This card helps the user..." If the sentence includes several workflows, forms, filters, or long reading sections, the card is too large.

For this project, the card job is: "This card helps the user find and open the React and Ellucian training guide."

## Step 2: Register the Card

The card is registered in `extension.js` with a stable type, source path, title, display card type, description, and page route. The source path points to `src/cards/TrainingGuideCard`.

Changing the card source file without updating `extension.js` will break the build or the runtime bundle. Changing identifiers after distribution may affect existing setup.

## Step 3: Build the Card Component

The card component imports PATH typography and spacing tokens, then renders a small list of featured chapters from generated manual metadata. It tells users to select the card to open the full page.

The card does not render the entire manual. That restraint is part of the design.

## Step 4: Add the Page Route

The card declares a `pageRoute` with route `/`. The page source is declared once at the extension level. In this project, `src/page/router.jsx` owns React routing and `src/page/Home.jsx` owns the reading experience.

## Step 5: Handle Data-Backed Cards

The training guide card uses generated local metadata, so it does not need loading or error states. A data-backed card does. If a card fetches data, design loading, empty, success, and error states before writing the component.

Data-backed cards should consume stable DTOs from a service or hook. They should not expose raw provider records in the UI.

## Manual Test Checklist

- Card title is clear.
- Card content fits the dashboard surface.
- Card can be reached and read with keyboard and assistive technology.
- Card opens the intended page.
- Links inside the card do not accidentally trigger page navigation when excluded.
- Page route loads with the Experience-provided base path.
- Lint and build pass.

## Common Mistakes

Avoid making the card a miniature application. Avoid forgetting to update `extension.js`. Avoid hardcoding secrets or tenant-specific URLs. Avoid shipping a data-backed card without loading, empty, and error states. Avoid copying a sample card without checking current package versions and local standards.

## Recommended Practices

Keep the card's user job small. Register metadata carefully. Use PATH components and tokens. Use pages for depth. Validate with `npm run lint` and `npm run build-dev`, then smoke-test inside the Experience host before calling it complete.

## Hands-On Exercise

Create a card concept for a "My Assigned Training" card. Write the one-sentence user job, the card title, the expected page route, and the four UI states required if the card reads from an API.

## Review Questions

1. What is the user job of the training guide card?
2. Why does the card not render the full manual?
3. Which metadata must match the card source file?
4. What states should a data-backed card render?
