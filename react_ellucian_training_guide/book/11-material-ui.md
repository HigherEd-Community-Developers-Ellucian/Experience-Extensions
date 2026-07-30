# 11. Material UI

## Purpose

Material UI is a React component library that implements Google's Material Design. It is useful to understand because many React developers have seen it before, many design-system concepts are easiest to learn through it, and Ellucian PATH itself builds on React component patterns that will feel familiar after studying Material UI.

In this repository, Material UI is not a direct application dependency. The extension uses `@ellucian/react-design-system` and imports PATH components from `@ellucian/react-design-system/core`. Treat Material UI as background knowledge unless a project explicitly chooses it for a non-Experience application or a locally approved surface.

## Learning Objectives

After this chapter, the learner should be able to:

- Explain what a design system provides.
- Describe Material UI's role as a React component library.
- Select components for layout, forms, tables, dialogs, alerts, and navigation.
- Apply accessibility and responsive design expectations.
- Explain why PATH should normally be preferred inside Ellucian Experience extensions.

## Verified Source Snapshot

Verified on July 30, 2026:

- Current Material UI documentation identifies Material UI v9.2.0.
- Material UI documentation describes the library as an open-source React component library implementing Google's Material Design.
- Material UI theming documentation describes `ThemeProvider`, theme customization, and component-level theme configuration.

These version details can change. Recheck official documentation before updating code examples or dependency recommendations.

## What a Design System Provides

A design system gives teams a shared language for building interfaces. It usually includes components, layout rules, typography, spacing, color, interaction states, accessibility guidance, and examples. The value is consistency. A developer should not invent a new button, table, alert, or dialog for every feature.

Material UI provides ready-made React components and customization APIs. PATH provides Ellucian-specific guidance and components for Ellucian products and Experience extensions. In Experience work, PATH is the closer match because users are inside the Ellucian ecosystem.

## Component Selection

Choose a component that matches the user job. Use a button for an action. Use a link for navigation. Use a table when users need to compare structured rows and columns. Use an alert for important status or error information. Use a dialog when the user must resolve a focused task before continuing.

Do not use a component only because it looks convenient. The component's semantics matter. A clickable `div` is not a button. A button that opens another page is often really a link. A table used only for layout creates accessibility problems.

## Theming and Customization

Material UI supports theme customization through a provider and theme object. That is useful in standalone React applications. In an Experience extension, however, avoid creating an independent visual system that conflicts with PATH or the Experience host. Local style choices should serve layout and clarity, not establish a competing brand.

If a project truly needs Material UI directly, document why PATH is not sufficient, which package version is installed, how theming is governed, and how accessibility will be verified.

## Accessibility and Responsive Behavior

A component library does not make an application accessible by itself. Developers still need labels, keyboard behavior, focus order, readable error states, sufficient contrast, and responsive layouts. Use official component guidance, then test the actual page.

For data-heavy pages, plan narrow viewport behavior early. Tables may need horizontal scrolling, stacked layouts, or narrower columns. Forms need labels and validation messages that remain associated with inputs.

## Common Mistakes

Avoid mixing PATH and Material UI components casually inside one Experience extension. Avoid overriding component styles so heavily that the component no longer behaves like the documented component. Avoid treating a design system as a paint layer applied after the workflow is built. Avoid assuming current Material UI examples match the transitive MUI version bundled inside PATH.

## Recommended Practices

Use PATH first for Experience extensions. Learn Material UI concepts because they transfer to React component design. Verify official docs before copying current examples. Keep theming decisions explicit. Test accessibility in the actual rendered page.

## Hands-On Exercise

Pick a common workflow such as filtering a training chapter list. Identify which UI elements are actions, which are navigation, which are status messages, and which are structured data. For each one, decide whether a PATH component, native HTML element, or Material UI component would be appropriate and explain why.

## Review Questions

1. Why is PATH normally preferred inside Experience extensions?
2. What is the difference between an action button and a navigation link?
3. Why does a component library not guarantee accessibility?
4. When would a project need to justify direct Material UI use?

## References

- Material UI overview, https://mui.com/material-ui/getting-started/
- Material UI theming, https://mui.com/material-ui/customization/theming/
