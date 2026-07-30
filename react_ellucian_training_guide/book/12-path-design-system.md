# 12. PATH Design System

## Purpose

The Ellucian PATH Design System is the primary design-system reference for Ellucian Experience extension UI. This chapter does not try to recreate PATH documentation. Its job is to point learners to the right PATH page, teach them how to read it, and show how to bring examples back into an Experience extension without assuming every public example matches the version available to their project.

Official PATH site: [https://path-designsystem.elluciancloud.com/](https://path-designsystem.elluciancloud.com/)

## Learning Objectives

After this chapter, the learner should be able to:

- Locate the official PATH Design System site and identify the sections most useful to Experience developers.
- Use component pages, source examples, token pages, iconography guidance, accessibility guidance, and release notes without copying blindly.
- Verify that a documented component or prop exists in the installed package before using it.
- Translate a PATH example into a small, Experience-safe implementation.
- Decide when native HTML is still the better semantic choice inside a PATH-based interface.

## How to Find the Right PATH Page

Start at the official site:

- PATH Design System: [https://path-designsystem.elluciancloud.com/](https://path-designsystem.elluciancloud.com/)

Use these areas first:

- **Getting Started**: use this to understand the package, imports, theming assumptions, and developer setup.
- **Components**: use this when choosing buttons, cards, dialogs, tables, tabs, forms, alerts, menus, and other visible UI building blocks.
- **Design Guidelines**: use this for accessibility, color, typography, writing standards, backgrounds, z-index, and general product behavior.
- **Utilities**: use this for design tokens such as spacing and color values.
- **Iconography**: use this before choosing or importing an icon.
- **Release Notes and Archives**: use these when the public documentation and the installed package version do not line up.

Do not use the PATH site as a place to memorize every component. Use it as a decision and verification tool while you are building.

## How to Use a PATH Component Page

A component page usually answers five practical questions:

1. **Should this component be used for this interaction?** Read the usage guidance before copying source.
2. **What props does it support?** Check the API or props table.
3. **What import path does it use?** Experience extensions usually import PATH components from `@ellucian/react-design-system/core`.
4. **What does a minimal example look like?** Use the source block as a starting point, not as final application code.
5. **What accessibility behavior is expected?** Look for labels, keyboard behavior, focus management, and semantic requirements.

When the PATH page includes a source example, copy only the part that solves the current problem. Remove demo data, placeholder handlers, and visual flourishes that do not belong in the extension.

## Version Check Before You Copy

The public PATH site may document a newer release than the PATH package available to an Experience extension. Before using a component from the website, identify the version your project actually uses.

Ask these questions:

1. Which PATH package version does this extension use?
2. Which icon package version does this extension use?
3. Does the documented component exist in that version?
4. Does the documented prop or event exist in that version?
5. Has the component been smoke-tested in the Experience host, not only in an isolated example?

If you have access to the project source, the dependency manifest and installed package metadata are useful places to check. If you are learning from the Experience page only, ask the project owner or mentor which PATH version the extension targets before relying on version-sensitive examples.

If the PATH website shows a component or prop that the installed package does not export, do not build a look-alike replacement first. Choose an installed PATH component, use semantic HTML, or plan a package upgrade with compatibility testing.

## Using Source Examples

PATH source examples are most useful when you read them in layers:

- **Imports**: identify the exact component, icon, hook, and token imports.
- **State**: separate demo-only state from state your extension actually needs.
- **Handlers**: replace sample callbacks with real application behavior.
- **Data**: remove sample arrays and connect the component to your provider, local content, or route state.
- **Accessibility**: preserve labels, titles, ARIA attributes, and keyboard-friendly patterns.
- **Styling**: keep PATH tokens and component props; add local styles only for layout and reading experience.

For example, if a PATH page shows a table with sample people, do not copy the sample people into your extension. Copy the table structure, verify the component is available, then bind it to the real data model for your feature.

## Tokens and Icons

Use the PATH token pages when a design decision involves spacing, color, typography, elevation, or surface treatment. Tokens keep an extension from drifting into one-off visual choices.

Use the iconography page before selecting icons. Prefer an existing PATH icon over custom SVG. Import icons from the installed `@ellucian/ds-icons` package only after confirming the icon exists locally.

## Accessibility and Mobile Defaults

PATH components help with consistency, but the extension still owns the complete user experience. After adding a component, test keyboard access, focus order, labels, contrast, and responsive behavior.

Long training content needs readable line lengths, scrollable source blocks, and tables that do not break narrow screens. PATH provides the visual system; the page still needs thoughtful layout.

## Recommended PATH Workflow

Use this workflow when adding or changing UI in an Experience extension:

1. Open the PATH site and find the closest component or guideline page.
2. Read the usage guidance before reading the source example.
3. Confirm the installed package version and export.
4. Copy the smallest useful example shape.
5. Replace demo data with real extension data.
6. Use PATH tokens for local spacing, borders, and colors.
7. Run lint and build.
8. Smoke-test in the Experience context.

## Common Mistakes

- Copying demo objects from PATH examples into application code.
- Assuming the public PATH release matches the installed package.
- Building a custom component before checking whether PATH already has one.
- Replacing semantic HTML with styled containers when a native element is clearer.
- Treating a successful build as proof that the UI works well in the Experience host.

## Practice Scenario

A learner needs to add a confirmation dialog to an Experience page.

They should:

1. Open [https://path-designsystem.elluciancloud.com/](https://path-designsystem.elluciancloud.com/).
2. Find the dialog or modal component documentation.
3. Read usage and accessibility guidance.
4. Check whether the documented component exists in the installed package.
5. Copy the smallest relevant source example.
6. Replace demo text and handlers with the real workflow.
7. Run validation and smoke-test keyboard behavior.

The goal is not to reproduce the PATH documentation. The goal is to use PATH documentation to make a correct project decision.

## Hands-On Exercise

Open the official PATH site and choose one component page that could improve an Experience page you are working on. Record:

- The component or guideline page you selected.
- Why it fits the user workflow.
- Which imports the example uses.
- Whether the component exists in your project's PATH version.
- What demo-only code you would remove before using the example.
- How you would validate the change.

## Review Questions

1. What is the official PATH Design System URL?
2. Which PATH sections should a new Experience developer check first?
3. Why should PATH source examples be treated as examples rather than application-ready code?
4. What should be verified before copying a PATH component or prop into this repository?
5. Why can semantic HTML still be the right choice inside a PATH-based page?

## References

- Ellucian PATH Design System: [https://path-designsystem.elluciancloud.com/](https://path-designsystem.elluciancloud.com/)
- Your project owner or mentor for the PATH and icon package versions used by your Experience extension.
