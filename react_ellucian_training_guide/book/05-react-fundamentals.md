# 5. React Fundamentals

## Purpose

React is a way to describe user interfaces as functions of data. Instead of manually changing pieces of the page whenever something happens, a developer describes what the interface should look like for each state. React re-renders the component when state changes.

For Experience development, this matters because cards and pages are small user-facing surfaces that must respond clearly to data, configuration, permissions, and user actions. A card should not become a hidden application squeezed into dashboard space. A page can support deeper workflows, but it still needs readable state boundaries and accessible interactions.

## Learning Objectives

After this chapter, the learner should be able to:

- Explain how React turns state into UI.
- Build functional components with props and local state.
- Render conditional, list, and form states accessibly.
- Recognize when composition is cleaner than a larger component.
- Describe why this training guide uses the card as an index and the page as the reading surface.

## Components and JSX

React applications are built from components. A component is a JavaScript or TypeScript function that returns JSX. JSX looks like markup, but it can include JavaScript expressions inside braces.

```tsx
type ChapterLinkProps = {
    title: string;
    completed: boolean;
};

function ChapterLink({ title, completed }: ChapterLinkProps) {
    return (
        <li>
            <span>{title}</span>
            {completed && <span aria-label="Complete">Complete</span>}
        </li>
    );
}
```

Component names start with a capital letter. Native HTML elements use lowercase names. That convention helps React and readers distinguish custom components from platform elements.

## Props

Props are inputs from a parent component. They should be treated as read-only. If a component needs to render a title, status, and callback, those values should be named directly in the prop contract. Do not pass a large object through several layers just because it is available.

```tsx
type LessonActionProps = {
    title: string;
    onStart: () => void;
};

function LessonAction({ title, onStart }: LessonActionProps) {
    return (
        <button type="button" onClick={onStart}>
            Start {title}
        </button>
    );
}
```

Notice that `onStart` is passed to `onClick`; it is not called during render. Event handlers should be passed as functions so React can call them in response to user interaction.

## State

State is data a component remembers between renders. Use state for values that can change because the user interacted, data loaded, or time passed. Do not put values in state when they can be derived from props or other state during render.

```tsx
import { useState } from 'react';

function CompletionToggle() {
    const [complete, setComplete] = useState(false);

    return (
        <button type="button" onClick={() => setComplete((current) => !current)}>
            {complete ? 'Mark incomplete' : 'Mark complete'}
        </button>
    );
}
```

The updater form, `setComplete((current) => !current)`, is useful when the next value depends on the previous value.

## Conditional Rendering

React uses normal JavaScript control flow for conditional rendering. Choose the form that is easiest to read. For multi-state UI, an early return or named helper is often clearer than a nested expression.

```tsx
function LessonStatus({ status }: { status: 'loading' | 'empty' | 'ready' | 'error' }) {
    if (status === 'loading') {
        return <p>Loading lessons...</p>;
    }

    if (status === 'empty') {
        return <p>No lessons are assigned.</p>;
    }

    if (status === 'error') {
        return <p role="alert">Lessons could not be loaded.</p>;
    }

    return <p>Lessons are ready.</p>;
}
```

The error state uses `role="alert"` so assistive technologies have a clear signal when the failure appears.

## Lists and Keys

Render lists with stable keys from data, such as an ID. Avoid using array indexes as keys when the list can be reordered, inserted into, or filtered. Stable keys help React preserve the right item identity across renders.

```tsx
function ChapterList({ chapters }: { chapters: Array<{ id: string; title: string }> }) {
    return (
        <ol>
            {chapters.map((chapter) => (
                <li key={chapter.id}>{chapter.title}</li>
            ))}
        </ol>
    );
}
```

## Forms

Forms should have labels, clear validation, and predictable submit behavior. Even a small filter field needs an accessible name.

```tsx
function ChapterFilter() {
    const [query, setQuery] = useState('');

    return (
        <label>
            Filter chapters
            <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
            />
        </label>
    );
}
```

In a production Experience page, the input would normally use the project's chosen design-system component. The accessibility contract is the same: the user must know what the field does.

## Composition

Composition means building a larger interface from smaller components with clear responsibilities. In this repository, `TrainingGuideCard` acts as an index and `HomePage` acts as the reader. That split is intentional. The card has dashboard-level responsibility; the page has reading and chapter-navigation responsibility.

When a component grows too large, look for responsibilities that can be named: navigation, section rendering, data loading, formatting, filtering, or action handling. Extract only when the new name reduces complexity.

## Common Mistakes

Avoid calling event handlers during render. Avoid storing derived values in state when they can be computed from existing data. Avoid hiding loading, empty, or error states until the end of implementation. Avoid putting page-sized workflows into cards because it makes the dashboard harder to scan and the workflow harder to use.

## Recommended Practices

Start with the UI states. Name props after what the component needs to render. Use stable keys. Keep forms labeled. Prefer page surfaces for deeper workflows. Keep cards compact, glanceable, and action-oriented.

## Hands-On Exercise

Build a `TrainingChapterList` component that receives chapters with `id`, `title`, `durationMinutes`, and `complete`. Render an ordered list, show completion state, and add a filter for incomplete chapters. Include an empty state when every chapter is complete.

## Review Questions

1. What is the difference between props and state?
2. Why should a card stay compact in Experience?
3. Why do list keys need to come from stable data?
4. When is composition better than adding more logic to one component?

## References

- React Quick Start, https://react.dev/learn
