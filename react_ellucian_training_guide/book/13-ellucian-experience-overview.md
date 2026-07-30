# 13. Ellucian Experience Overview

## Purpose

Ellucian Experience extensions let institutions add focused card and page experiences to the Experience dashboard. This chapter introduces only the concepts verified by this repository, local standards, and public Ellucian developer resources. It deliberately avoids inventing tenant setup, deployment, authentication, or API behavior.

## Learning Objectives

After this chapter, the learner should be able to:

- Explain the difference between the extension, card, and page surfaces used in this repository.
- Identify which behaviors are verified in local code and which require official or institution-specific documentation.
- Describe the role of Ellucian developer sample repositories.
- Avoid inventing platform behavior.

## Verified In This Repository

This repository declares one extension in `extension.js`. The extension contains one card:

```js
{
    type: 'ReactEllucianTrainingGuideCard',
    source: './src/cards/TrainingGuideCard',
    pageRoute: {
        route: '/',
        excludeClickSelectors: ['a']
    }
}
```

The page is declared separately:

```js
page: {
    source: './src/page/router.jsx',
    applyCardRoles: true
}
```

The card source is `src/cards/TrainingGuideCard.jsx`. The page router source is `src/page/router.jsx`. The page reader is `src/page/Home.jsx`.

## Card and Page Responsibilities

The card is a compact dashboard surface. In this project, it indexes the manual and lets the user open the page. The page is the deeper reading surface. It renders the generated manual content, chapter and appendix navigation, code blocks, tables, and long-form instructional prose.

This separation is not only a design preference. It keeps the dashboard scannable and gives longer workflows a page-sized surface.

## Runtime Hooks and Controls

The page uses `usePageControl` from `@ellucian/experience-extension-utils` to set the Experience page title. Local standards also identify other high-value hooks such as `useCardInfo`, `usePageInfo`, `useExtensionInfo`, `useUserInfo`, `useDashboardInfo`, and `useData`, but this repository should not teach detailed behavior for those hooks until the chapter example actually uses and verifies them.

## Public Ellucian Developer Resources

The Ellucian Developer Community lists repositories for Experience, Integration, and Data Connect. Public Experience sample repositories are useful concept references, including sample cards and Ethos-backed Experience examples. Treat sample repositories as learning material, not as proof of local deployment, authentication, or production standards.

## Institution-Specific Boundaries

> **Institution-specific input required:** Document local Experience setup, card management, registration, approved tenants, deployment process, role assignment, authentication model, support contacts, and rollback process.

## Common Mistakes

Avoid calling a local build a deployment. Avoid copying sample repository code without checking package versions and local standards. Avoid teaching hook behavior that has not been verified in this repository. Avoid putting a page-sized workflow into a card.

## Recommended Practices

Read `extension.js` first. Confirm card and page source paths. Use runtime hooks for Experience integration. Use PATH for UI. Keep platform-specific claims sourced. Mark local gaps visibly instead of guessing.

## Hands-On Exercise

Open `extension.js`, `src/cards/TrainingGuideCard.jsx`, `src/page/router.jsx`, and `src/page/Home.jsx`. Draw the path from dashboard card to page reader. Label which parts are Experience metadata, React routing, generated content, and UI rendering.

## Review Questions

1. Which file declares the card source?
2. Which file declares the page source?
3. Why is the card only an index in this project?
4. What information must be supplied by the institution before deployment guidance is complete?

## References

- Ellucian Developer Community, https://github.com/ellucian-developer
- Ellucian Experience SDK sample extensions, https://github.com/ellucian-developer/experience-sdk-sample-extensions
- Ellucian Experience Ethos examples, https://github.com/ellucian-developer/experience-ethos-examples
