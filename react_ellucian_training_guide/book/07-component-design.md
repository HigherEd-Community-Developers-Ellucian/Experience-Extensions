# 7. Component Design

## Purpose

Good component design makes an application easier to read, test, review, and maintain. A component should have a job that can be explained without describing every line inside it. When a component has too many jobs, bugs become harder to isolate because display logic, state transitions, data access, formatting, permissions, and error handling all compete for attention.

In Ellucian Experience work, component boundaries also help protect the difference between cards and pages. A card should be compact and dashboard-friendly. A page can carry a deeper workflow, but it still needs clear sections, predictable navigation, and platform-aware behavior.

## Learning Objectives

After this chapter, the learner should be able to:

- Separate presentation from data access where useful.
- Identify when a component is becoming too large.
- Use shared components without creating unclear abstractions.
- Design loading, empty, error, and success states as part of the component contract.
- Keep Experience runtime integration visible instead of burying it in unrelated UI code.

## Start With the User Job

Before naming components, name the user job. A dashboard card might answer, "What needs my attention today?" A page might support, "Review all assigned training chapters and open the one I need." Those are different jobs and should not be forced into one component simply because they share data.

For this training guide, the card's job is indexing. The page's job is reading and navigating. That division keeps the card scannable and leaves the manual content room to breathe on the page.

## Presentation and Data Access

A useful default is to keep data access in service modules or custom hooks, then pass display-ready props into presentation components. This does not mean every component needs a container/presentation pair. It means the boundary should be clear when a component would otherwise fetch data, transform data, handle errors, and render markup all at once.

```tsx
type LessonState =
    | { status: 'loading' }
    | { status: 'empty' }
    | { status: 'error'; message: string }
    | { status: 'success'; lessons: Array<{ id: string; title: string }> };

function LessonStatePanel({ state }: { state: LessonState }) {
    if (state.status === 'loading') {
        return <p>Loading lessons...</p>;
    }

    if (state.status === 'empty') {
        return <p>No lessons are assigned.</p>;
    }

    if (state.status === 'error') {
        return <p role="alert">{state.message}</p>;
    }

    return (
        <ol>
            {state.lessons.map((lesson) => (
                <li key={lesson.id}>{lesson.title}</li>
            ))}
        </ol>
    );
}
```

This component does not know how lessons are loaded. It knows how to render the states it receives. That makes it easy to review and easy to test with fixed inputs.

## Feature-Based Organization

Organize by feature when files naturally change together. A training guide feature might have a page component, chapter navigation component, content data, and progress hook. Keeping those files near each other can reduce the cost of understanding a change.

Shared components belong in a shared location only when they are truly shared. Do not move a component into a shared folder after its first use just because it feels reusable. Wait until a second use clarifies the shared contract.

## Recognizing Oversized Components

A component is probably too large when it has many unrelated state variables, several effects, multiple data-fetching concerns, repeated conditional blocks, or markup that is difficult to scan. The fix is not always extraction. Sometimes the better fix is to remove derived state, move formatting to a helper, or simplify the user flow.

Use these questions:

- Can the component's job be described in one sentence?
- Are loading, empty, error, and success states easy to locate?
- Is platform integration, such as `usePageControl` or `useData`, visible and intentional?
- Would a reviewer know where to add a new field, action, or state?

## Error Boundaries and Failure States

A component should not assume every dependency succeeds. API-backed UI needs a failure state. A page-level workflow may also need an error boundary so a rendering failure in one region does not turn the entire extension into a blank surface.

Error boundaries are not a replacement for normal error states. Use ordinary error states for expected failures like a 404, a permission denial, or a temporary API outage. Use an error boundary for unexpected render-time failures.

## Configuration Handling

Experience extensions often receive runtime configuration from card, page, or extension context. Keep configuration reading near the integration boundary and convert raw configuration into a small internal shape. That prevents stringly typed configuration from spreading through the UI.

> **Institution-specific input required:** Document approved configuration keys, default values, and who may change them in Experience Setup.

## Common Mistakes

One common mistake is building a card as if it were a full page. Another is creating a shared component before the shared use case is known. A third is mixing API calls, transformation logic, permission checks, and large markup blocks inside one component. A fourth is treating loading and error states as afterthoughts rather than part of the component contract.

## Recommended Practices

Name components after user-visible responsibilities. Keep cards compact. Use pages for deeper workflows. Keep data access separate when it improves clarity. Make UI states explicit. Let shared components earn their shared status. Keep Experience runtime hooks and configuration use easy to find during review.

## Hands-On Exercise

Create a `LessonStatePanel` component that accepts a discriminated union with loading, empty, error, and success states. Render an ordered list in the success state. Use `role="alert"` for the error message. Then write down which component or hook would own the data fetch in a real Experience page.

## Review Questions

1. What is the user job of a dashboard card?
2. When is it useful to separate data access from presentation?
3. Why should shared components not be created too early?
4. What is the difference between an expected error state and an error boundary?
