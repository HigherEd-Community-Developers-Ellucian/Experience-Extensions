# 8. State and Data Flow

## Purpose

State is any value the interface needs to remember while the user works. Data flow is the path those values take between components, hooks, services, and the Experience runtime. When state ownership is clear, a developer can answer three questions quickly: where does this value come from, who is allowed to change it, and which UI states depend on it?

This chapter teaches local state, derived state, parent-child communication, context, reducers, and data flow diagrams. The goal is not to use the most advanced state tool. The goal is to choose the smallest owner that makes the workflow understandable.

## Learning Objectives

After this chapter, the learner should be able to:

- Choose the smallest owner for each piece of state.
- Avoid duplicated or stale derived state.
- Pass data and events through component boundaries clearly.
- Recognize when context or reducers are appropriate.
- Diagram data flow for an Experience card or page before implementation.

## Local State

Use local state when a value belongs to one component and changes because of user interaction or local workflow. A selected tab, an open dialog, a filter value, or a pending form field can often live close to the UI that uses it.

```tsx
const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
```

Local state is easiest to understand when it has one owner. If sibling components need the same value, move the state to their nearest shared parent and pass values and callbacks down.

## Derived State

Derived state is a value that can be calculated from existing data. Do not store it separately unless there is a measured reason. Separate stored copies can drift.

```ts
const completedCount = chapters.filter((chapter) => chapter.complete).length;
const totalCount = chapters.length;
const percentComplete = totalCount === 0
    ? 0
    : Math.round((completedCount / totalCount) * 100);
```

If the calculation is expensive or the result is passed to memoized children, use `useMemo`. Otherwise, a plain calculation during render is usually clearer.

## Parent-Child Data Flow

React data normally flows down through props. Events flow up through callbacks. A parent owns state, passes the current value to children, and passes event handlers that describe allowed changes.

```tsx
function ChapterPicker({ chapters }: { chapters: Chapter[] }) {
    const [selectedId, setSelectedId] = useState(chapters[0]?.id ?? null);

    return (
        <ChapterList
            chapters={chapters}
            selectedId={selectedId}
            onSelectChapter={setSelectedId}
        />
    );
}
```

This keeps the child component focused. The child does not decide where state lives; it reports that the user selected a chapter.

## Context

Use context for values that many components need and that would otherwise be passed through several layers without being used. Common examples include locale, theme, authenticated user summary, or page-level training progress. Avoid context for every value. Broad context can make changes harder to trace because any consumer may update when the provider value changes.

For Experience development, runtime hooks such as `useUserInfo`, `usePageInfo`, and `useExtensionInfo` are already context providers from the host. Prefer those platform signals when the value belongs to Experience.

## Reducers

Use a reducer when state transitions are easier to understand as named events. Reducers are helpful for workflows with several related values, such as selecting a chapter, marking it complete, resetting progress, and recording an error.

```ts
type ProgressAction =
    | { type: 'select'; chapterId: string }
    | { type: 'complete'; chapterId: string }
    | { type: 'reset' };
```

The benefit is reviewability. A reviewer can inspect every transition in one function instead of hunting across many event handlers.

## Data Flow Diagram

```mermaid
flowchart LR
    Runtime[Experience runtime] --> Page[Training guide page]
    Page --> Navigation[Chapter navigation]
    Page --> Reader[Chapter reader]
    Page --> ProgressHook[Progress hook]
    Navigation --> Page
    Reader --> Page
```

Use diagrams like this during planning. They make hidden assumptions visible before code is written.

## Common Mistakes

Avoid copying props into state just because they arrive from a parent. Avoid duplicating derived values like counts, filtered lists, or labels. Avoid putting unrelated workflow values into one large object when separate state values would be clearer. Avoid introducing global state before local or parent-owned state has proven insufficient.

## Recommended Practices

Start local. Lift state only when more than one component needs it. Derive values during render unless there is a concrete reason to memoize. Use callbacks that describe user intent. Use reducers for named transitions. Diagram the data flow for API-backed workflows before building them.

## Hands-On Exercise

Build a `useTrainingProgress` hook that accepts a list of chapters and returns completed count, total count, percent complete, and incomplete chapters. Then build a component that owns the selected chapter ID and passes the selected value plus an `onSelectChapter` callback to a list component.

## Review Questions

1. How do you decide where state should live?
2. Why can derived state become stale?
3. What flows down through props, and what flows up through callbacks?
4. When is a reducer clearer than multiple independent state setters?
