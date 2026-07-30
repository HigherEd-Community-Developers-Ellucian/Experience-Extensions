# 9. Routing and Navigation

## Purpose

Routing decides which page or view is active. Navigation gives the user a way to move there. In an Ellucian Experience extension, routing has two layers: the Experience host opens the extension page from a card, and the React application can manage page-level routes or view state inside that page.

This chapter teaches route ownership, React Router patterns used by this repository, card-to-page navigation, deep-link considerations, and accessible navigation behavior.

## Learning Objectives

After this chapter, the learner should be able to:

- Explain route ownership in a React application.
- Use React Router patterns consistent with this repository.
- Design navigable pages without overloading cards.
- Preserve accessible navigation labels and focus behavior.
- Decide when internal view state is enough and when a route is worth adding.

## Route Ownership

A route is a public address for a view. If a user, support analyst, or tester needs to open a view directly, a route may be appropriate. If the user is simply switching between sections inside a reading surface, local view state may be enough.

This repository uses `react-router-dom` 5.2.0 and a `BrowserRouter` with `basename={props.pageInfo.basePath}` in `src/page/router.jsx`. That basename matters because the Experience host provides the base path for the extension page.

## Card-to-Page Navigation

The card declares `pageRoute` in `extension.js`. That makes the card an entry point into the page without building a full workflow inside the dashboard card. The card should tell the user what is available and then let the page carry the deeper interaction.

Do not put page-level navigation into the card. If the user needs multiple steps, filters, forms, or long-form reading, move the workflow to the page.

## Page-Level Navigation

The current training guide page uses local state for chapter selection. That is acceptable for the first manual surface because the chapter list and content are loaded together and the user is navigating within one page. If future requirements include shareable chapter links, browser back/forward behavior for every chapter, or direct support links to a specific section, then chapter selection should move into the route.

```tsx
const [selectedSlug, setSelectedSlug] = useState(manualChapters[0].slug);
```

Local state is simpler, but it is not addressable. Routes are more powerful, but they create a contract that must be maintained.

## Accessible Navigation

Navigation needs a clear label and interactive controls that keyboard users can reach. Use semantic containers such as `nav` with `aria-label`, and use real buttons or links for interactive choices. The visual selected state should not be the only signal; the component state should also be obvious from text, focus, and structure.

For long navigation lists, group related links. The training guide groups generated entries into Chapters and Appendices so readers do not have to scan one flat list.

## Deep Links and Browser History

Deep links are useful when a route represents a stable destination. They are also a maintenance promise. If a chapter slug changes, old links may break. Before adding deep links, decide whether chapter IDs are stable, how redirects will work, and who owns link cleanup.

## Common Mistakes

Avoid adding routes for every small UI toggle. Avoid using buttons when the user expects a real link to a stable destination. Avoid using links for actions that do not navigate. Avoid hardcoding assumptions about the Experience base path. Avoid hiding full workflows inside the card because it is the first surface the user sees.

## Recommended Practices

Let the Experience card open the page. Use the page for deeper workflows. Use React Router for stable destinations and local state for lightweight in-page selection. Keep navigation keyboard-accessible. Treat public routes as contracts.

## Hands-On Exercise

Inspect `src/page/router.jsx` and `src/page/Home.jsx`. Identify which navigation is owned by Experience, which routing is owned by React Router, and which view selection is currently local state. Then write the requirement that would justify turning chapter selection into a route.

## Review Questions

1. Why does this repository use `props.pageInfo.basePath` in the router?
2. When is local view state better than adding a route?
3. What makes a route a maintenance contract?
4. Why should a card not carry a page-sized workflow?
