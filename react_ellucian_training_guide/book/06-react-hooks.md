# 6. React Hooks

## Purpose

Hooks let functional components use React features such as state, effects, context, reducers, memoization, and reusable behavior. Hooks are powerful because they keep related behavior close to the component using it. They are also easy to misuse when a developer treats them like ordinary functions.

This chapter focuses on the hooks a developer needs for everyday React and Experience extension work. The goal is to write components that are clear, predictable, and compatible with the Experience runtime.

## Learning Objectives

After this chapter, the learner should be able to:

- Use `useState`, `useEffect`, `useMemo`, `useCallback`, `useContext`, and `useReducer`.
- Explain dependency arrays and cleanup behavior.
- Extract reusable custom hooks.
- Avoid common hook ordering and stale-closure mistakes.
- Use Experience runtime hooks intentionally, such as `usePageControl` for page title updates.

## Rules of Hooks

Hooks must be called at the top level of a React function component or custom hook. Do not call hooks inside loops, conditions, nested functions, or event handlers. React relies on hook call order to connect state and effects to the right component instance.

```tsx
function LessonCounter() {
    const [count, setCount] = useState(0);

    return (
        <button type="button" onClick={() => setCount((value) => value + 1)}>
            Completed lessons: {count}
        </button>
    );
}
```

The hook call stays at the top of the component. The event handler updates state later.

## `useState`

Use `useState` for local values that change over time. Keep state minimal. If a value can be calculated from props or existing state, calculate it during render instead of storing another copy.

```tsx
const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
```

The type parameter is useful because the initial value is `null`, but later values will be strings.

## `useEffect`

Use `useEffect` to synchronize the component with something outside the render calculation: a page title, a subscription, a timer, a network request, or a browser API. Effects should not be used just to calculate values that can be derived during render.

```tsx
function TrainingGuidePage() {
    const { setPageTitle } = usePageControl();

    useEffect(() => {
        setPageTitle('React and Ellucian Training Guide');
    }, [setPageTitle]);

    return <main>{/* page content */}</main>;
}
```

This pattern is used in the Experience page because the page title belongs to the host runtime, not to local JSX alone.

## Cleanup Behavior

Effects that subscribe to something should return a cleanup function. Cleanup prevents stale listeners, timers, or requests from continuing after the component no longer needs them.

```tsx
useEffect(() => {
    const id = window.setInterval(refreshStatus, 60000);
    return () => window.clearInterval(id);
}, [refreshStatus]);
```

If the dependency changes, React runs the cleanup before applying the next effect. That is why dependencies should describe everything the effect reads from the component scope.

## `useMemo` and `useCallback`

Use memoization when it protects a real cost or keeps a reference stable for a child component or effect. Do not wrap every calculation automatically. Extra memoization can make simple components harder to understand.

```tsx
const incompleteChapters = useMemo(
    () => chapters.filter((chapter) => !chapter.complete),
    [chapters]
);

const selectChapter = useCallback((chapterId: string) => {
    setSelectedChapterId(chapterId);
}, []);
```

In many components, a plain variable or inline function is enough. Reach for memoization when there is a concrete reason.

## `useContext` and `useReducer`

Use context when many components need the same value and prop drilling is making the design harder to follow. Use a reducer when state transitions are complex enough that naming events is clearer than scattering many state setters through a component.

```tsx
type Action =
    | { type: 'select'; chapterId: string }
    | { type: 'complete'; chapterId: string };

type State = {
    selectedChapterId: string | null;
    completedChapterIds: string[];
};

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'select':
            return { ...state, selectedChapterId: action.chapterId };
        case 'complete':
            return {
                ...state,
                completedChapterIds: [...state.completedChapterIds, action.chapterId]
            };
        default:
            return state;
    }
}
```

Reducers make state transitions visible and testable. They are useful when the workflow matters as much as the values.

## Custom Hooks

A custom hook is a function that starts with `use` and calls other hooks. Extract a custom hook when the behavior has a meaningful name and can be reused or tested independently.

```tsx
function useIncompleteChapters(chapters: Array<{ id: string; complete: boolean }>) {
    return useMemo(
        () => chapters.filter((chapter) => !chapter.complete),
        [chapters]
    );
}
```

Do not extract custom hooks simply to make a file shorter. Extract them when the behavior has a stable concept behind it.

## Experience Runtime Hooks

Experience extensions should prefer runtime hooks for platform context and controls. This repository uses `usePageControl` to set the page title from the page component. Later chapters will cover hooks such as `useCardInfo`, `usePageInfo`, `useExtensionInfo`, `useUserInfo`, `useDashboardInfo`, and `useData` when platform context, configuration, roles, or authenticated API access are needed.

Ellucian-specific behavior must be verified before it is presented as final guidance.

## Common Mistakes

Avoid missing dependencies in effects. Avoid adding dependencies by suppressing lint warnings instead of understanding why the effect reads that value. Avoid using effects to copy props into state. Avoid custom hooks with vague names like `useHelper`; a custom hook should describe a real behavior.

## Recommended Practices

Keep hook calls at the top level. Keep state minimal. Use effects for synchronization, not routine calculation. Return cleanup functions for subscriptions and timers. Let lint warnings guide dependency review. Use Experience runtime hooks when interacting with the host instead of creating local-only substitutes.

## Hands-On Exercise

Build a `useChapterProgress` hook. It should accept a list of chapters with completion status and return `completedCount`, `totalCount`, `percentComplete`, and `incompleteChapters`. Then use it in a small component that renders progress text and an incomplete chapter list.

## Review Questions

1. Why must hooks be called in the same order on every render?
2. When should an effect return a cleanup function?
3. What is a good reason to use `useMemo`?
4. Why is `usePageControl` a better fit for page title updates than local component state?

## References

- React built-in Hooks reference, https://react.dev/reference/react/hooks
