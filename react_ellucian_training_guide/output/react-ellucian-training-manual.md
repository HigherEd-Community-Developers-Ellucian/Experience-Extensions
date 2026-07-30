<!-- Generated from book/. Do not edit output directly. -->

# React and Ellucian Experience Developer Training Manual

Prepared for developer onboarding.

Author: Lyle Henderson

The Markdown source in this folder is the system of record for the Experience page reading surface.

## AI Assistance Disclosure

Portions of this guide were drafted, reviewed, or refined with assistance from ChatGPT by OpenAI. All content was reviewed and edited by Lyle Henderson, who is responsible for the final material.

Suggested citation for the AI tool when a formal citation is needed:

OpenAI. (2026). ChatGPT [Large language model]. https://chat.openai.com/

## License, Warranty, and Liability

Copyright (C) 2026 Lyle Henderson.

This project is distributed under the GNU General Public License version 3 or later. See the repository `LICENSE` file for the full license terms.

This material is provided for developer education and community learning. It is not official Ellucian documentation, legal advice, security advice, or a production deployment procedure. Even when shared in a private community, treat the repository as public-facing: do not add secrets, private tenant details, confidential institutional procedures, regulated data, or credentials.

The software, examples, documentation, and generated training content are provided "as is", without warranty of any kind. To the fullest extent permitted by applicable law, the author and contributors are not liable for damages or losses arising from use of this material. Before using any example or procedure in a real Ellucian Experience environment, verify it against current official documentation, local policy, security requirements, accessibility requirements, and the target tenant configuration.

> **Institution-specific input required:** Add institution name, owning team, document owner, review cadence, and any narrower approved distribution audience if the community distribution changes.




# 1. How to Use This Guide

## Purpose

This manual is a working path for developers who need to build React applications and Ellucian Experience extensions with confidence. It is not meant to be read once and filed away. A learner should read a chapter, run the matching example, complete the exercise, and use the review questions to check whether the concepts are ready for project work.

The guide is written for mixed experience levels. A developer who already knows React can move quickly through the foundations and spend more time on Experience-specific patterns, institutional APIs, scoping, deployment, and supportability. A developer who is newer to React should work through the early chapters slowly and practice the exercises before moving into the capstone.

## Learning Objectives

After this chapter, the learner should be able to:

- Explain how the training manual, examples, appendices, and Experience page fit together.
- Choose a realistic study pace.
- Distinguish complete guidance from institution-specific placeholders.
- Use exercises and review questions as evidence of readiness.

## How the Materials Fit Together

The `book/` directory contains the Markdown source chapters. Those files are the source of truth for generated documents and long-form maintenance. The Experience card is intentionally small: it is only an index that helps a user find and open the manual from the dashboard. The Experience page is the main reading surface.

The `examples/` directory contains companion code. Substantial code samples should live there instead of only inside the manual because examples are easier to validate when they are actual files. A chapter may quote a small code block for teaching, but larger examples should point back to a runnable or checkable file.

The appendices contain reusable templates and checklists. These are meant to be copied into project work: intake notes, risk registers, pull request descriptions, test plans, deployment checklists, and ownership records.

## Suggested Pace

For a new developer, a four-week path is realistic. In week one, focus on environment setup, JavaScript, TypeScript, and React fundamentals. In week two, study hooks, component design, state, routing, and APIs. In week three, move into design systems, Ellucian Experience concepts, testing, and debugging. In week four, practice scoping, production readiness, deployment documentation, and the capstone.

Mentors can compress or stretch this sequence. The important rule is that each learning block should produce evidence: a completed exercise, a reviewed code sample, a written project intake, or a working capstone increment.

## Complete Versus Placeholder Content

Some topics are stable enough to describe directly, such as the difference between props and state or the purpose of a project intake template. Other topics are version-sensitive or institution-specific. Ellucian Experience configuration, authentication behavior, deployment approvals, and local API access must be verified before they are treated as final guidance.

When the manual needs local input, it uses this marker:

> **Institution-specific input required:** Document the local process here.

Do not remove that marker by guessing. Replace it only with verified local procedure, a source link, and an owner.

## Exercise

Open `PROJECT_STATUS.md`, `TASKS.md`, and the chapter list in `book/`. Identify three topics you already know well and three topics that need mentor support. Add those notes to your personal onboarding plan.

## Review Questions

1. Which directory is the system of record for the manual?
2. Why should large code examples live in `examples/`?
3. What should you do when a chapter contains an institution-specific placeholder?
4. Why is the Experience card only an index?

## References

- `PROJECT_STATUS.md`
- `TASKS.md`
- `STYLE_GUIDE.md`




# 2. Development Environment

## Purpose

A reliable development environment lowers the cost of every later lesson. React and Ellucian Experience work depends on Node.js, npm, Git, browser developer tools, editor support, and local configuration discipline. The goal is not to install every possible tool. The goal is to make the local machine predictable enough that build failures point to real project problems instead of hidden workstation drift.

## Learning Objectives

After this chapter, the learner should be able to:

- Check the Node.js and npm versions expected by a repository.
- Explain why environment variables must not be committed.
- Run the basic install, lint, build, and documentation validation commands.
- Use browser and React developer tools during local debugging.
- Record setup issues in a way another developer can act on.

## Node.js and npm

Start by reading the repository instead of guessing. In this project, `package.json` declares an engine requirement of `>=20.18.1`, while the generated scaffold README previously referenced Node 24.13.0. That conflict must be resolved before this guide is complete. Until then, contributors should record the Node version they used when validating a build.

Use these commands to inspect the local environment:

```powershell
node --version
npm --version
npm run
```

The `npm run` command is useful because it lists the scripts the repository actually supports. This matters in Experience repositories where generated scaffolds, institutional wrappers, and project helper scripts can differ from project to project.

## Git and Editor Setup

Git should be configured with the developer's institutional identity, a sensible default branch strategy, and line-ending behavior that matches team policy. Do not use broad cleanup commands to hide line-ending churn. If a repository shows unexpected mass changes, prove whether the diff is real before cleaning it up.

The recommended editor should support JavaScript, TypeScript, JSX, ESLint, formatting, Git integration, and Markdown preview. Visual Studio Code is common, but the key requirement is that the developer can read diagnostics and run project scripts without leaving the repository.

## Environment Variables

Experience extensions commonly use `.env` for local build and upload configuration. Secrets, tokens, and tenant-specific values must stay out of source control. This repository includes `sample.env` so contributors can see expected keys without exposing private values.

> **Institution-specific input required:** Document how developers request upload tokens, which tenants are approved for testing, and how secrets should be rotated or revoked.

## Browser Tools

Browser developer tools are part of the development environment. A developer should be comfortable inspecting network requests, reading console errors, checking rendered accessibility labels, and confirming responsive behavior. React Developer Tools can help inspect component props and state during local debugging.

For Experience work, local testing may also involve live reload against an approved tenant. Because that uses a real Experience environment, the local process must be documented by the institution rather than assumed from a scaffold.

## Setup Verification Checklist

- Confirm Node and npm versions.
- Run `npm install` when dependencies are not present.
- Run `npm run docs:validate`.
- Run `npm run examples:validate`.
- Run `npm run lint`.
- Run `npm run build-dev`.
- Record any missing dependency, token, tenant, or local policy issue in `PROJECT_STATUS.md`.

## Common Mistakes

One common mistake is copying setup steps from another Experience repository without checking this repository's scripts. Another is committing `.env` values or pasting a token into documentation. A third is treating a local build as proof that deployment and registration steps are known. Build success proves the bundle compiled; it does not prove institutional release readiness.

## Exercise

Run the setup verification checklist. If dependencies are missing, record that fact and identify the next command needed. If a command fails, capture the command, the failure summary, and the likely owner of the fix.

## Review Questions

1. Why should you inspect `package.json` before running project commands?
2. What is the difference between a local build and a deployment-ready release?
3. Which setup details are institution-specific?
4. What should never be committed to source control?




# 3. Modern JavaScript

## Purpose

React components are built from JavaScript expressions. A developer who understands modern JavaScript can write smaller components, avoid unnecessary state, and transform API data clearly. This chapter focuses on the language features that appear constantly in React and Experience extension work.

## Learning Objectives

After this chapter, the learner should be able to:

- Use `const` and `let` with clear scope.
- Transform arrays and objects without mutation.
- Use destructuring, spread syntax, optional chaining, and nullish coalescing.
- Write async functions with useful error handling.
- Organize code with modules.

## Variables and Scope

Use `const` by default. It tells the reader that the binding will not be reassigned. Use `let` only when reassignment is part of the algorithm. Avoid `var` in modern application code because its function-level scoping makes behavior easier to misread.

```js
const courseTitle = 'Experience Extension Basics';
let completedLessons = 0;
completedLessons += 1;
```

The value inside a `const` object can still change, which is why React code should avoid mutating arrays and objects directly. Treat data as immutable unless there is a specific local reason not to.

## Objects, Arrays, and Destructuring

Institutional applications often work with records: students, employees, courses, tasks, requests, and notifications. Destructuring keeps functions focused on the fields they actually use.

```js
const learner = {
    id: 'A00123456',
    name: 'Jordan Lee',
    program: 'Computer Science',
    advisor: null
};

const { name, advisor } = learner;
const advisorName = advisor?.name ?? 'Advisor not assigned';
```

Optional chaining protects access to missing nested values. Nullish coalescing provides a fallback only when the left side is `null` or `undefined`, which is usually what you want for API data.

## Array Transformations

Prefer array methods that describe intent. Use `map` to transform each item, `filter` to keep matching items, `find` to locate one item, and `reduce` when you are deriving a single value from a collection.

```js
const notifications = [
    { id: 1, title: 'Submit timesheet', audience: 'employee', read: false },
    { id: 2, title: 'Registration opens', audience: 'student', read: true },
    { id: 3, title: 'Benefits deadline', audience: 'employee', read: false }
];

const unreadEmployeeNotifications = notifications
    .filter((notice) => notice.audience === 'employee')
    .filter((notice) => !notice.read)
    .map((notice) => notice.title);
```

This style reads like a data pipeline. It is also easier to test outside React before the same transformation is used in a component.

## Promises and Async Functions

API integration depends on asynchronous code. Use `async` and `await` to make request flow readable, and handle errors where the application can make a useful decision.

```js
export async function loadCourseSummary(fetchJson, courseId) {
    try {
        const course = await fetchJson(`/api/courses/${courseId}`);
        return {
            status: 'success',
            title: course.title,
            instructor: course.instructor?.displayName ?? 'Instructor not assigned'
        };
    } catch (error) {
        return {
            status: 'error',
            message: error instanceof Error ? error.message : 'Unable to load course'
        };
    }
}
```

React components can then render loading, empty, success, and error states without mixing display code with low-level request details.

## Common Mistakes

Avoid mutating arrays that came from props or state. Avoid hiding failed requests with a generic fallback that makes bad data look valid. Avoid writing long inline transformations inside JSX when a named variable or helper would make the intent easier to review.

## Exercise

Open `examples/javascript-exercises/student-notifications.js`. Read the data transformation functions, then add one more function that returns unread notification counts grouped by audience.

## Review Questions

1. Why is `const` preferred for most bindings?
2. What problem does optional chaining solve?
3. When should API error handling return a display-friendly object?
4. Why are pure data transformations useful before writing React components?




# 4. TypeScript Foundations

## Purpose

TypeScript helps developers describe the shape of application data before the application is running. In institutional applications, that matters because data is rarely perfect. A student may not have an assigned advisor, an employee record may omit a preferred name, and an API response may represent an error differently from a success response. TypeScript does not remove the need for runtime checks, but it makes assumptions visible while the code is being written and reviewed.

This chapter focuses on the TypeScript patterns a React and Ellucian Experience developer needs first: primitive types, object types, interfaces, type aliases, unions, generics, narrowing, nullable values, component props, hooks, events, and API responses.

## Learning Objectives

After this chapter, the learner should be able to:

- Define primitive, object, union, and generic types.
- Choose between interfaces and type aliases.
- Model nullable institutional data without falling back to `any`.
- Type React props, events, hooks, and service responses.
- Use narrowing before accessing fields that may not exist.

## Everyday Types

Start with the values the code already uses. Strings, numbers, booleans, arrays, and objects cover most application data. The purpose of a type is not to decorate the code. The purpose is to explain what the next function can rely on.

```ts
type Learner = {
    id: string;
    displayName: string;
    program: string;
    advisorName: string | null;
    completedLessons: number;
    active: boolean;
};

const learner: Learner = {
    id: 'A00123456',
    displayName: 'Jordan Lee',
    program: 'Computer Science',
    advisorName: null,
    completedLessons: 3,
    active: true
};
```

The `advisorName` field is intentionally `string | null`. That is better than pretending the value will always be present. Nullable data should be modeled honestly, then handled deliberately in the UI.

## Interfaces and Type Aliases

Interfaces and type aliases can both describe object shapes. A useful team convention is to use interfaces for public object contracts that may be implemented or extended, and type aliases for unions, utility types, or compact local shapes. The most important rule is consistency inside a repository.

```ts
interface CourseSummary {
    id: string;
    title: string;
    instructorName: string | null;
}

type LoadState = 'idle' | 'loading' | 'success' | 'empty' | 'error';
```

The `CourseSummary` interface describes a record. The `LoadState` alias describes a constrained set of allowed state values. A string union like this is much safer than passing arbitrary strings through a component.

## API Response Unions

API responses should be typed around the states the UI must render. For many Experience cards and pages, that means loading, empty, success, and error. A discriminated union makes those states explicit.

```ts
type ApiResult<T> =
    | { status: 'loading' }
    | { status: 'empty' }
    | { status: 'success'; data: T }
    | { status: 'error'; message: string };

function getResultLabel<T>(result: ApiResult<T>): string {
    if (result.status === 'success') {
        return 'Loaded';
    }

    if (result.status === 'error') {
        return result.message;
    }

    return result.status;
}
```

The `status` field narrows the union. Inside the success branch, TypeScript knows `data` exists. Inside the error branch, it knows `message` exists. This mirrors the mental model a reviewer should use when checking UI states.

## Typing React Props

Props should describe the component contract in plain terms. If a component renders a lesson summary, type the fields it needs rather than passing a loose object from an API directly into the component.

```tsx
type LessonStatus = 'not-started' | 'in-progress' | 'complete';

type LessonBadgeProps = {
    title: string;
    status: LessonStatus;
    required: boolean;
};

export function LessonBadge({ title, status, required }: LessonBadgeProps) {
    return (
        <article aria-label={title}>
            <h3>{title}</h3>
            <p>Status: {status}</p>
            {required && <p>Required for onboarding</p>}
        </article>
    );
}
```

This example keeps the component focused on presentation. The component does not need to know the entire API record, only the display contract.

## Typing Hooks and Events

Hooks often infer types from the initial state, but inference is not always enough. When state starts as `null`, provide the expected type so later code is not forced into `any`.

```tsx
type Profile = {
    id: string;
    displayName: string;
};

const [profile, setProfile] = useState<Profile | null>(null);
```

Event types should be specific enough to document the source element. In a form field handler, that may be `React.ChangeEvent<HTMLInputElement>`. The goal is to make the event target safe to read without guessing.

## Avoiding `any`

The `any` type is a pressure release valve, not a design tool. It disables the checks that make TypeScript useful. If the shape is unknown because an API has not been documented, prefer `unknown`, validate or narrow the value, and record the missing contract.

```ts
function getDisplayName(value: unknown): string {
    if (
        typeof value === 'object' &&
        value !== null &&
        'displayName' in value &&
        typeof value.displayName === 'string'
    ) {
        return value.displayName;
    }

    return 'Unknown person';
}
```

This is more verbose than `any`, but it is honest. It tells the next developer that the boundary is not trusted yet.

## Common Mistakes

A common mistake is modeling every field as required because the happy-path sample response includes every field. Another is using `any` for API responses because the exact schema is inconvenient to write. A third is typing a component around a full backend record when it only needs three display fields. That couples the UI to backend changes that should not affect it.

## Recommended Practices

Model nullable data explicitly. Use string unions for known state values. Create service-level response types that match UI states. Keep API contracts separate from presentation props. Use `unknown` and narrowing at untrusted boundaries. Add institution-specific API gaps to the project intake rather than hiding them in code.

## Hands-On Exercise

Create a `CourseSummary` type with `id`, `title`, `term`, `instructorName`, and `enrolledCount`. Allow `instructorName` to be `null`. Then write a function that accepts a `CourseSummary` and returns a display label. The label should use `Instructor not assigned` when the instructor is missing.

## Review Questions

1. Why is `string | null` better than pretending a nullable value is always a string?
2. What does a discriminated union make easier to review?
3. When should a component receive display props instead of a full API record?
4. Why is `unknown` safer than `any` at an untrusted boundary?

## References

- TypeScript Handbook: Everyday Types, https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
- TypeScript Handbook: Narrowing, https://www.typescriptlang.org/docs/handbook/2/narrowing.html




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




# 10. API Integration

## Purpose

API integration connects the user interface to institutional systems, Ellucian services, and project-owned backends. The safest React code does not let source-specific details leak into every component. It reads stable DTOs, handles expected states, and keeps secrets server-side.

This chapter teaches REST concepts, JSON, HTTP methods, status codes, service modules, request cancellation, loading states, pagination, retries, caching, secure configuration, and Experience data boundaries.

## Learning Objectives

After this chapter, the learner should be able to:

- Explain REST, JSON, HTTP methods, and status codes.
- Keep API access separate from presentation logic.
- Render loading, empty, success, and error states.
- Identify authentication, authorization, rate limit, and privacy concerns.
- Apply the repository data contract: UI consumes stable DTOs, provider details stay behind adapters, and secrets stay server-side.

## REST and JSON

Most front-end API work starts with HTTP and JSON. A request has a method, URL, headers, and sometimes a body. A response has a status code, headers, and usually a body. The UI should not treat every non-empty response as success. A 401, 403, 404, 409, 412, 429, or 500 class failure means the user experience needs a deliberate path.

Do not expose raw backend records directly to components. Convert provider-specific shapes into stable DTOs at the service boundary.

```ts
type CourseDto = {
    id: string;
    title: string;
    instructorName: string | null;
    enrolledCount: number;
};
```

The DTO says what the UI can rely on. It does not reveal whether the data came from Ellucian Ethos, Data Connect, API Designer, or an institutional service.

## Service Modules

A service module owns request details and response mapping. Components should call a function with a clear purpose, such as `loadTrainingCourses`, and receive a typed result.

```ts
type ApiResult<T> =
    | { status: 'success'; data: T }
    | { status: 'empty' }
    | { status: 'error'; message: string };
```

This makes UI state explicit. The presentation component can render the result without knowing the provider details.

## Loading, Empty, Success, and Error States

Every API-backed UI should deliberately render loading, empty, success, and error states. Loading tells the user the request is in progress. Empty tells the user the request succeeded but no records match. Error tells the user the request failed. Success renders the data.

Avoid using empty lists for both empty and error. That hides operational problems and makes support harder.

## Request Cancellation

When a component starts a request inside an effect, the component may unmount before the request completes. Use an `AbortController` with `fetch` where practical, and make sure the cleanup aborts the pending request.

```ts
const controller = new AbortController();
const response = await fetch(url, { signal: controller.signal });
```

In production code, the abort belongs in effect cleanup. The point is that the request lifecycle should match the component lifecycle.

## Pagination, Retries, and Caching

Pagination protects the application from loading too much data at once. Retries can help with transient failures, but they should be limited and should not repeat unsafe writes. Caching can reduce repeated reads, but cached data needs an invalidation strategy.

Before adding a retry or cache, ask what failure it is solving and how stale data will be detected.

## Experience Data Boundaries

The local contract policy for this repo is:

- UI consumes stable DTOs, not raw Oracle columns or API Designer route shapes.
- Source-specific details stay behind provider adapters.
- Prefer Data Connect pipelines for read-heavy aggregation and shaping.
- Prefer API Designer actions for controlled writes.
- Use Schema Designer when DTO contracts need shared governance or reuse outside this Experience extension.
- Keep `ethosApiKey` and other secrets server-side.

These rules protect the page and card from provider churn. They also make review easier because data ownership, shape, and security boundaries are visible.

> **Institution-specific input required:** Document approved APIs, authentication model, token handling, Data Connect ownership, API Designer ownership, rate limits, and escalation contacts.

## Common Mistakes

Avoid fetching directly inside a display component when a service or hook would make the contract clearer. Avoid returning raw provider records to the UI. Avoid hardcoding secrets, tokens, tenant IDs, or base URLs into source files. Avoid treating all failures as the same generic error. Avoid retrying writes without idempotency or product-owner approval.

## Recommended Practices

Model DTOs first. Keep provider adapters small and named. Return typed results that match UI states. Cancel requests tied to component lifecycle. Use pagination for large collections. Document rate limits and ownership before production. Keep secrets server-side.

## Hands-On Exercise

Build a `loadCourseSummaries` service that accepts a `fetchJson` function and returns an `ApiResult<CourseDto[]>`. Map a raw provider response into `CourseDto`. Return `empty` when the provider returns no courses and `error` when the request fails.

## Review Questions

1. Why should UI components consume DTOs instead of raw provider records?
2. What is the difference between empty and error?
3. When should a request be cancelled?
4. Why should secrets stay server-side?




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




# 12. PATH Design System

## Purpose

The Ellucian PATH Design System is the primary design-system reference for Ellucian Experience extension UI. It gives developers a shared vocabulary for components, typography, spacing, iconography, accessibility, and product consistency across Ellucian surfaces.

This chapter teaches how to use PATH responsibly in this repository: verify the installed package, use PATH components and tokens first, avoid unsupported component claims, and keep accessibility and mobile behavior part of the design from the beginning.

## Learning Objectives

After this chapter, the learner should be able to:

- Explain when to use PATH components instead of custom UI.
- Apply layout, typography, spacing, and interaction patterns consistently.
- Preserve accessibility and responsive behavior.
- Recognize version-sensitive component API changes.
- Distinguish the current public PATH release from the package version installed in this repository.

## Verified Source Snapshot

Verified on July 30, 2026:

- The public PATH website identifies the current PATH release as 8.6.0.
- This repository currently installs `@ellucian/react-design-system` 8.2.2 and `@ellucian/ds-icons` 5.2.1.
- This repository imports `makeStyles`, `TextLink`, and `Typography` from `@ellucian/react-design-system/core`, and spacing/color tokens from `@ellucian/react-design-system/core/styles/tokens`.

Because the installed package is not the same as the current public release, examples in this manual should be checked against the installed package before they are treated as build-ready.

## Use PATH First

In an Experience extension, start with PATH components and tokens. This keeps the extension visually and behaviorally aligned with the host environment. Use native HTML where it provides the right semantics and PATH does not add value. Use custom components when a workflow needs composition, not because a local style feels more interesting.

The training guide page currently uses PATH typography, links, and design tokens while relying on semantic HTML for navigation, lists, code blocks, and tables. That is a reasonable pattern: PATH supplies the visual language, and native elements preserve accessible structure.

## Tokens and Consistency

Tokens are named values for design decisions such as spacing and color. Use them instead of scattering raw values through the UI. This repository uses tokens such as `spacing20`, `spacing30`, `spacing40`, `spacing50`, `colorBrandNeutral100`, and `colorBrandNeutral200`.

Tokens do not remove design judgment. They give developers a constrained set of choices so margins, borders, spacing, and surfaces feel intentional.

## Component Version Risk

Component APIs can change between PATH releases. Before using a component, verify it exists in the installed package and check the current official documentation. This is especially important when upgrading PATH major or minor versions.

Past local upgrade notes also warn that Path upgrades should confirm target Experience SDK, React, and package compatibility before changing versions. Treat lint and build as necessary checks, then manually smoke-test important component families such as buttons, tabs, tables, dialogs, dropdowns, alerts, icons, and popper-like interactions.

## Accessibility and Mobile Defaults

PATH components help, but the application still owns the final user experience. Test keyboard access, focus order, labels, contrast, and responsive behavior. Long training content needs readable line lengths, scrollable code blocks, and table overflow that does not break narrow screens.

## Common Mistakes

Avoid copying examples from a newer PATH release into an older installed package without verification. Avoid mixing visual systems. Avoid replacing semantic HTML with styled containers when a native element would be clearer. Avoid assuming a build proves the UI is usable in the Experience host.

## Recommended Practices

Use PATH components and tokens first. Verify package versions before writing examples. Keep custom CSS focused on layout and readability. Build with semantic HTML. Smoke-test in the Experience host before calling a UI complete.

## Hands-On Exercise

Inspect `src/page/Home.jsx` and identify every PATH import, every token import, and every native HTML element. Explain why each native element is still appropriate even though the page uses PATH.

## Review Questions

1. What PATH version is installed in this repository?
2. Why is the current public PATH release not automatically the same as this repo's runtime target?
3. What should be verified before copying a PATH component example?
4. Why does semantic HTML still matter in a PATH-based page?

## References

- Ellucian PATH Design System, https://path-designsystem.elluciancloud.com/
- Local package metadata: `package.json` and `node_modules/@ellucian/react-design-system/package.json`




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




# 16. Authentication and Security

## Purpose

Authentication and security are not features to bolt on after the interface works. They shape what the application may know, what it may show, what actions it may allow, and how failures should be handled. For Ellucian Experience development, the safest training posture is to teach durable concepts, follow local platform contracts, and mark institution-specific behavior clearly instead of guessing.

This chapter covers authentication, authorization, user context, sensitive data, secrets, client/server boundaries, API security risks, logging, privacy, and when to involve security and data owners.

## Learning Objectives

After this chapter, the learner should be able to:

- Distinguish authentication, authorization, and user context.
- Identify sensitive data and secrets.
- Explain why API keys and service secrets must stay server-side.
- Recognize common API security risks.
- Know when to involve security, privacy, and data owners.
- Record unsupported assumptions visibly.

## Verified Source Snapshot

Verified on July 30, 2026:

- OWASP API Security Top 10 2023 lists API risks including broken object-level authorization, broken authentication, broken object property-level authorization, unrestricted resource consumption, and broken function-level authorization.
- IETF RFC 9700, published January 2025, is the OAuth 2.0 Security Best Current Practice and updates earlier OAuth 2.0 security guidance.
- NIST SP 800-63-4 supersedes SP 800-63-3 and covers identity proofing, authentication, federation, authenticators, enrollment, and related assertions.

These sources provide general security context. They do not define this institution's Experience authentication, authorization, tenant, or deployment process.

## Authentication, Authorization, and User Context

Authentication answers, "Who is this user or client?" Authorization answers, "What is this user or client allowed to do?" User context is the runtime information the application receives about the current user, environment, role, or page.

Do not treat user context as permission by itself. A role or context value in the UI may help tailor the interface, but sensitive decisions must be enforced at the API or platform boundary that owns the data or action.

## Client-Side UI Is Not an Enforcement Boundary

React can hide a button, disable a form, or show a different message. Those choices improve usability, but they do not secure the action. A user can still send network requests outside the UI. The backend, Data Connect pipeline, API Designer route, or provider must enforce authorization.

Use the UI to prevent mistakes. Use the server-side boundary to prevent unauthorized access.

## Secrets and Tokens

Secrets include API keys, client secrets, shared secrets, upload tokens, and service credentials. They must not be committed to source control or bundled into client-side JavaScript. This repository's data contract explicitly says to keep `ethosApiKey` and other secrets server-side.

Environment variables can keep secrets out of source files, but they are not magic. Developers must know where secrets are stored, who can read them, how they rotate, and how they are revoked.

> **Institution-specific input required:** Document local secret storage, token request, token rotation, revocation, audit, and incident-response processes.

## Sensitive Data and Privacy

Institutional applications may handle student, employee, course, financial, or identity data. Collect the minimum data needed for the user job. Do not log sensitive payloads. Do not show data simply because it is available from an API. Confirm data classification and audience before exposing fields in a card or page.

When in doubt, involve the data owner, security team, privacy team, or institutional compliance owner before implementation.

## API Security Risks

OWASP's API security risks are useful review prompts. For Experience development, pay special attention to:

- Object-level authorization: can the user access only records they are allowed to access?
- Authentication: are tokens and sessions validated correctly by the owning service?
- Object property-level authorization: are sensitive fields filtered before reaching the UI?
- Resource consumption: can a user trigger expensive queries or repeated calls?
- Function-level authorization: are administrative actions protected server-side?
- API inventory: are routes, owners, versions, and environments documented?

These risks map directly to project intake. If the team cannot answer who owns the API, who may access each record, and what fields are safe, the project is not ready for build.

## OAuth and Federation

Many modern institutional systems use OAuth, OpenID Connect, SAML, or another federated identity pattern. Do not invent the local pattern. Use the institution's approved identity provider, application registration process, scopes, redirect URI rules, token lifetime rules, and server-side token handling.

RFC 9700 is useful background for OAuth security, but it does not replace local identity architecture.

> **Institution-specific input required:** Document the approved identity provider, application registration process, OAuth/OIDC/SAML pattern, scopes, redirect URI policy, token lifetime policy, and support contacts.

## Logging and Error Handling

Logs should help support the application without exposing sensitive data. Record correlation IDs, operation names, status categories, and safe diagnostic detail. Avoid logging access tokens, secrets, full identity payloads, full student records, or raw provider responses that may contain private data.

User-facing errors should be clear without leaking internals. "You do not have permission to view this record" is safer than exposing route names, table names, or provider stack traces.

## Common Mistakes

Avoid treating a hidden UI control as real authorization. Avoid putting API keys in `.env` if the value will still be bundled into browser code. Avoid logging raw payloads during debugging and forgetting to remove the logs. Avoid assuming a sample repository's auth flow is approved locally. Avoid proceeding when data ownership is unknown.

## Recommended Practices

Start security review during scoping. Keep secrets server-side. Use stable DTOs that expose only fields the UI needs. Enforce authorization at the owning API or provider. Log safely. Document institutional identity and deployment behavior with named owners. Use OWASP, IETF, and NIST references for general review vocabulary, then follow local policy for implementation.

## Hands-On Exercise

Take a proposed card that shows employee training assignments. Identify the data fields, data owner, user roles, API owner, sensitive fields, required authorization checks, safe log fields, and institution-specific questions that must be answered before build.

## Review Questions

1. What is the difference between authentication and authorization?
2. Why is hiding a button not enough to secure an action?
3. Why must API keys and service secrets stay server-side?
4. Which owners should be involved before exposing sensitive institutional data?

## References

- OWASP API Security Top 10 2023, https://owasp.org/API-Security/editions/2023/en/0x11-t10/
- IETF RFC 9700, OAuth 2.0 Security Best Current Practice, https://datatracker.ietf.org/doc/html/rfc9700
- NIST SP 800-63-4 Digital Identity Guidelines, https://pages.nist.gov/800-63-4/sp800-63.html




# 17. Ellucian and Institutional APIs

## Purpose

Experience applications often need data from Ellucian services, institutional services, Data Connect pipelines, API Designer actions, or project-owned backend routes. The user interface should not care which provider produced a field. It should consume stable DTOs, render expected states, and keep provider-specific details behind adapters.

This chapter teaches API assessment, provider boundaries, DTOs, Data Connect, API Designer, Schema Designer, source tracking, and safe integration habits without fabricating Ellucian or institutional behavior.

## Learning Objectives

After this chapter, the learner should be able to:

- Identify API owners, documentation, authentication, rate limits, and data contracts.
- Model loading, empty, error, and partial-data states.
- Keep service modules separate from UI.
- Record the source URL and version or commit for derived examples.
- Apply the repository's provider boundary policy.

## API Assessment Before Build

Do not start by writing `fetch`. Start by assessing the source:

- Who owns the API?
- Is documentation current?
- What environment should be used for development and testing?
- What authentication and authorization model applies?
- Which fields are approved for this audience?
- What are the rate limits, paging rules, and error formats?
- What support team owns production issues?

If these answers are missing, record them in the project intake and treat them as blockers or risks.

## Stable DTOs

The UI should consume a stable DTO, not raw provider records. A DTO is the contract between the data layer and the presentation layer.

```ts
type TrainingAssignmentDto = {
    id: string;
    title: string;
    dueDate: string | null;
    status: 'not-started' | 'in-progress' | 'complete';
};
```

This shape is intentionally small. If a provider returns thirty fields and the UI needs four, map four. Smaller DTOs reduce privacy exposure and make component contracts easier to review.

## Provider Adapters

Provider adapters isolate source-specific details. One adapter might map an Ellucian response, another might map an institutional API response, and another might use mock data for examples. The UI should not know which one is active.

This repository's local contract policy is:

- UI consumes stable DTOs, not raw Oracle columns or API Designer route shapes.
- Source-specific details stay behind provider adapters.
- Prefer Data Connect pipelines for read-heavy aggregation and shaping.
- Prefer API Designer actions for controlled writes.
- Use Schema Designer when DTO contracts need shared governance or reuse outside this Experience extension.
- Keep `ethosApiKey` and other secrets server-side.

## Data Connect, API Designer, and Schema Designer

Use Data Connect when a read-heavy workflow needs aggregation, shaping, or provider-side composition. Use API Designer for controlled writes or actions where the institution needs a governed endpoint. Use Schema Designer when the DTO contract needs shared governance or reuse beyond one extension.

These are platform strategy guidelines, not proof that any specific tenant, pipeline, route, or schema exists.

> **Institution-specific input required:** Document approved Data Connect pipelines, API Designer routes, Schema Designer schemas, owners, environments, permissions, and promotion process.

## Ellucian Developer Sample Repositories

Ellucian developer sample repositories can teach concepts, package structure, and integration patterns. They should not be copied into production without review. Always record the repository URL and commit or release used when deriving an example.

Samples may lag current package versions or omit local security, accessibility, i18n, and deployment requirements.

## Error and Partial Data States

APIs can fail in many ways. A user may be unauthorized, the record may not exist, the provider may time out, the response may be partial, or a downstream dependency may be unavailable. Do not collapse every case into an empty list.

For user-facing UI, model states explicitly:

- Loading: request in progress.
- Empty: request succeeded and no records match.
- Success: usable data is available.
- Partial: some data loaded, but some fields or sources failed.
- Error: request failed or access was denied.

Partial data deserves special attention. It may be better to show available safe data with a warning than to fail the whole page, but that decision needs product and support agreement.

## Source Tracking

Every API-derived lesson should record:

- API or sample repository URL.
- Version, commit, or documentation date.
- Fields used.
- Assumptions.
- Institution-specific differences.
- Validation performed.

This protects the manual from becoming a collection of untraceable examples.

## Common Mistakes

Avoid returning raw provider records to UI components. Avoid teaching a mock API shape as if it were an official Ellucian contract. Avoid hardcoding tenant URLs, route IDs, or secrets. Avoid treating sample repositories as production architecture. Avoid ignoring rate limits and paging until performance problems appear.

## Recommended Practices

Assess APIs before build. Map providers into DTOs. Keep adapters small. Model partial and error states. Store secrets server-side. Record source URLs and versions. Treat Data Connect, API Designer, and Schema Designer as governed platform surfaces with named owners.

## Hands-On Exercise

Choose one API needed for a training assignment page. Complete the API assessment template in the appendices. Define the DTO the UI should consume, list fields excluded from the DTO, and identify whether the workflow is read-heavy, write-oriented, or shared-contract-oriented.

## Review Questions

1. Why should the UI consume DTOs instead of raw provider responses?
2. When should Data Connect be considered?
3. When is API Designer a better fit?
4. What source information must be recorded when deriving an example?

## References

- Local data strategy, `docs/data-strategy.md`
- Ellucian Developer Community, https://github.com/ellucian-developer
- OWASP API Security Top 10 2023, https://owasp.org/API-Security/editions/2023/en/0x11-t10/




# 18. Project Evaluation and Scoping

## Purpose

Project evaluation is the work that happens before code. It turns a request into a problem statement, identifies the people and systems involved, exposes assumptions, and decides whether the first release is clear enough to build. Skipping this work usually does not save time. It moves uncertainty into implementation, review, deployment, and support.

For Experience development, scoping is especially important because a card or page often sits at the intersection of users, institutional data, Ellucian platform behavior, local APIs, privacy expectations, and operational ownership. A good developer asks enough questions to protect the user, the institution, and the future maintainer.

## Learning Objectives

After this chapter, the learner should be able to:

- Define the business problem, users, stakeholders, current state, and desired future state.
- Assess data sources, API availability, authentication, permissions, accessibility, security, privacy, performance, and supportability.
- Write acceptance criteria and a definition of done.
- Decide what belongs in the first release.
- Identify institution-specific inputs that must be supplied before implementation.

## Start With the Problem

A request often arrives as a solution: "Build a card that shows training." Before accepting the solution, restate the problem. Who is struggling? What work is slow, risky, confusing, or invisible? What changes if the project succeeds?

A better problem statement is specific:

"Employees miss required training deadlines because assignments are spread across email and a separate training system. Managers need a dashboard signal that shows which assigned trainings require action this week."

That statement reveals users, urgency, data needs, and a likely first-release shape.

## Stakeholders and Users

Stakeholders are not always users. A decision maker may approve funding. A process owner may define the workflow. A data owner may approve fields. A security reviewer may approve access. A support team may own production incidents. The target user may only see the final card.

List these roles early:

- Decision maker.
- Product or process owner.
- Data owner.
- API or platform owner.
- Security and privacy reviewers.
- Support owner.
- Target users and affected users.

If a role is missing, record the gap. Do not quietly assign ownership to the developer by default.

## Current State and Future State

The current state describes how the work happens today. The future state describes how it should work after release. Capture both. A current-state workflow may reveal that the proposed application duplicates an existing tool, depends on unavailable data, or solves only a symptom.

Ask:

- Where does the user start today?
- What systems do they use?
- What manual steps are involved?
- What errors or delays happen most often?
- What should be faster, safer, clearer, or more supportable after release?

## Existing Solutions and Build-Versus-Buy

Before building, check whether an existing Ellucian feature, institutional application, vendor workflow, report, or configuration change already solves the problem. A custom Experience extension is appropriate when it creates clear user value and has an owner, data path, and support model.

Build-versus-buy analysis does not need to be heavy for every small feature. It does need to be explicit when the request overlaps a vendor product, compliance workflow, or critical institutional process.

## Data and API Assessment

Data availability often decides scope. Identify the source system, API owner, field definitions, authentication model, authorization rules, rate limits, environments, and support contacts. If a read-heavy workflow needs aggregation or shaping, consider Data Connect. If the workflow needs controlled writes, consider API Designer. If a DTO contract needs governance or reuse, consider Schema Designer.

Follow the repository data strategy: UI consumes stable DTOs, provider details stay behind adapters, and secrets stay server-side.

## Security, Privacy, and Accessibility

Security asks whether the user is allowed to see or do something. Privacy asks whether the application should expose the data for this purpose and audience. Accessibility asks whether people can use the application with different devices, assistive technologies, and interaction needs.

These are not final checklist items. They affect scope. A feature that cannot meet authorization, privacy, or accessibility expectations is not ready for build.

## Assumptions, Constraints, and Risks

An assumption is something believed but not yet proven. A constraint is a boundary the project must work within. A risk is something that could harm delivery, operations, security, user trust, or maintainability.

Write them down in plain language:

- Assumption: Training assignment data is available in the test environment.
- Constraint: The card must work inside the Experience dashboard.
- Risk: The API owner has not confirmed rate limits.

Each meaningful risk needs an owner and mitigation.

## Acceptance Criteria and Definition of Done

Acceptance criteria describe what must be true for the feature to be accepted. They should be testable. A definition of done describes the engineering and operational quality bar.

Example acceptance criterion:

"Given an employee with no assigned training, when the card loads, then the card shows an empty state that says no training is currently assigned."

Example definition of done items:

- Code reviewed.
- Lint and build pass.
- Loading, empty, success, and error states validated.
- Accessibility reviewed.
- API owner and support owner documented.
- Deployment and rollback plan approved.

## Worked Example

Vague request:

"Can we get a training card in Experience?"

Scoped request:

"Build an Experience card that shows employees whether they have required training due in the next 14 days. The card opens a page with assignment details. The first release is read-only. Data comes from the approved training assignments API through a provider adapter that returns `TrainingAssignmentDto`. The card renders loading, empty, success, and error states. Manager views, reminders, write-back completion, and analytics are out of scope for release one."

Open questions:

- Who owns the training assignment API?
- Which roles may view assignments?
- Are due dates timezone-sensitive?
- What support team owns production incidents?
- Which Experience tenants are approved for testing?

## Common Mistakes

Avoid accepting a solution statement as a problem statement. Avoid building before the data owner is known. Avoid saying "simple card" when the workflow needs a page, API integration, security review, and support model. Avoid leaving support ownership unresolved. Avoid treating institution-specific process as obvious.

## Recommended Practices

Use the intake template. Name stakeholders and owners. Define the current and future workflow. Assess APIs before coding. Record assumptions and risks. Write testable acceptance criteria. Keep out-of-scope items explicit. Confirm maintenance ownership before release.

## Hands-On Exercise

Use the project intake template to evaluate this request: "Build a card so supervisors can see employee training status." Create a problem statement, stakeholder list, data/API questions, release-one scope, out-of-scope list, risks, and five acceptance criteria.

## Review Questions

1. Why should a developer restate the problem before accepting the requested solution?
2. What is the difference between a stakeholder and a target user?
3. Why can data availability decide scope?
4. What makes acceptance criteria testable?




# 19. Feature Definition and Prioritization

## Purpose

Feature prioritization turns a scoped request into a phased plan. It protects the first release from becoming a drawer stuffed with every useful idea. A good plan names what is required, what can wait, what is nice but optional, and what is explicitly out of scope.

For Experience applications, prioritization also protects the user surface. Cards should stay compact. Pages should support deeper workflows. API, security, accessibility, and support work must be included in the plan instead of treated as invisible engineering overhead.

## Learning Objectives

After this chapter, the learner should be able to:

- Group features as required, important but deferrable, nice-to-have, and out of scope.
- Write user stories and acceptance criteria.
- Estimate complexity and confidence.
- Plan technical spikes and phased delivery.
- Manage change without losing the release goal.

## Define the First Release

The first release should solve a real problem for a real user with a supportable workflow. It does not need every feature the team can imagine. It does need enough value to justify release.

A useful first-release statement includes:

- Target user.
- User job.
- Data source.
- Core workflow.
- Required UI states.
- Explicit exclusions.
- Operational owner.

Example:

"Release one lets employees see required training due in the next 14 days and open a page with details. It is read-only, uses the approved training assignments DTO, and excludes manager views, reminders, analytics, and write-back."

## Prioritization Groups

Use four groups:

- Required for initial release: without this, the release does not solve the problem.
- Important but deferrable: valuable soon, but not required for first release.
- Nice-to-have: useful if cheap, but not worth delaying release.
- Explicitly out of scope: not part of this project or phase.

Out-of-scope items are not negative. They reduce ambiguity and protect trust. If someone asks later why a feature is missing, the team can point to the agreed boundary.

## User Stories

A user story names the user, action, and value:

"As an employee, I want to see required training due soon so that I can complete it before the deadline."

User stories are not enough by themselves. Add acceptance criteria so reviewers and testers know what must be true.

```text
Given an employee has three required trainings due within 14 days
When the card loads
Then the card shows the count and the nearest due date
```

## Complexity and Confidence

Complexity estimates describe implementation effort and uncertainty. Confidence describes how much evidence supports the estimate. A small feature with unknown API access may have low confidence. A larger UI change with clear patterns may have medium or high confidence.

Use simple labels:

- Complexity: small, medium, large.
- Confidence: low, medium, high.

Low confidence should trigger a spike, not a padded estimate disguised as certainty.

## Technical Spikes

A spike is a time-boxed investigation. Use one when the team needs evidence before estimating or committing. Good spike questions are specific:

- Can the approved API return due training assignments for the current user?
- Can the data be shaped into the proposed DTO?
- Does the Experience page have the needed runtime context?
- Are permissions different for employees and supervisors?

A spike should produce evidence: notes, sample response shape, proof-of-concept code, or a recommendation.

## Dependency Mapping

Features depend on data, API routes, roles, content, design decisions, platform setup, and approvals. Map dependencies before sequencing work. A feature blocked by API ownership should not sit quietly in the first sprint as if it were ready.

Use a dependency map to show what must happen first. For example, API assessment comes before DTO mapping, DTO mapping comes before card data rendering, and card rendering comes before final manual test scripts.

## Phased Delivery

Phase delivery by user value and risk. A practical sequence might be:

1. Static UI with generated mock DTOs.
2. Provider adapter with test environment data.
3. Loading, empty, success, and error states.
4. Role-aware behavior.
5. Production readiness and support documentation.

This sequence gives reviewers something concrete early while still respecting data and security boundaries.

## Change Control

Change is normal. Untracked change is the problem. When a new feature request appears, decide whether it is required for the release goal, deferrable, nice-to-have, or out of scope. Record the decision and the reason.

Do not absorb new scope silently. Silent scope changes create surprise, missed validation, and operational gaps.

## Worked Example

Vague request:

"Supervisors should see training status too."

Feature breakdown:

| Feature | Priority | Reason |
| --- | --- | --- |
| Employee sees own due training | Required | Solves release-one user problem. |
| Card opens details page | Required | Card cannot carry all assignment detail. |
| Supervisor sees direct reports | Deferrable | Valuable but adds role, privacy, and data complexity. |
| Email reminders | Nice-to-have | Useful but not needed for first Experience release. |
| Write training completion back to source system | Out of scope | Controlled write requires separate API Designer and ownership review. |

The supervisor feature may become release two after role rules, data ownership, privacy, and API support are confirmed.

## Common Mistakes

Avoid calling everything required. Avoid treating technical work as separate from feature scope. Avoid estimating low-confidence work as if it were known. Avoid deferring accessibility, error states, and support documentation until after development. Avoid accepting new scope without changing the plan.

## Recommended Practices

Write the first-release goal. Group features visibly. Pair user stories with acceptance criteria. Estimate complexity and confidence separately. Use spikes to reduce uncertainty. Sequence by dependencies. Keep a change log of scope decisions.

## Hands-On Exercise

Take the supervisor training request from the previous chapter. Create a feature inventory with at least eight candidate features. Place each into required, deferrable, nice-to-have, or out of scope. Add complexity and confidence for each required feature.

## Review Questions

1. Why is "out of scope" a useful category?
2. What is the difference between complexity and confidence?
3. When should a technical spike be used?
4. How does phased delivery reduce release risk?




# 20. Testing

## Purpose

Teach a practical testing strategy for React and Experience work.

## Learning Objectives

- Explain unit, component, integration, and end-to-end testing concepts.
- Mock API responses.
- Test loading and error states.
- Include accessibility and manual regression checks.

## Planned Sections

- Unit testing.
- Component testing.
- Integration testing.
- End-to-end concepts.
- React Testing Library.
- Mocking APIs.
- Accessibility checks.
- Manual test plans.

## Why Testing Matters

Testing is not a separate activity at the end of development. It is how a team proves that the behavior it promised is still true after code changes, dependency updates, configuration changes, and production deployments.

For Experience extensions, good testing answers four questions:

- Does the component render the right information?
- Does the user workflow behave correctly across loading, empty, success, and error states?
- Does the application handle platform inputs and provider responses safely?
- Can another developer verify the change without guessing?

The goal is not to test every implementation detail. The goal is to protect important behavior.

## The Testing Pyramid

Use different test types for different confidence needs.

| Test Type | Best For | Common Tools | Risk It Reduces |
| --- | --- | --- | --- |
| Unit test | Pure functions and mapping logic | Jest, Vitest, TypeScript checks | Incorrect calculations or data transforms |
| Component test | React rendering and user interaction | React Testing Library | UI regressions |
| Integration test | Component plus provider or adapter boundary | React Testing Library, mocked fetch/client | Incorrect loading, error, or DTO behavior |
| End-to-end test | Browser workflow in a running app | Playwright, Cypress | Broken routes, environment config, deployment issues |
| Manual smoke test | Final human workflow review | Browser, accessibility tooling | Missed visual, workflow, or platform-context issues |

Most training-guide examples should start with unit and component tests. Use end-to-end tests for critical workflows, not every button.

## What To Test First

Start with the behavior that would matter to a user or support team.

Good first targets:

- DTO mapping between provider responses and UI props.
- Empty, loading, success, and error states.
- User actions such as search, filter, open details, submit, or retry.
- Permission-based or role-based visibility.
- Links, routes, and navigation actions.
- Date, status, amount, and count formatting.

Avoid fragile tests that assert internal implementation details, such as exact hook names, local variable names, or incidental wrapper elements.

## Unit Testing Mapping Logic

Provider responses often contain fields that are awkward for UI components to use directly. Put mapping logic in a small function and test it before it reaches React.

```ts
type CourseResponse = {
  id: string;
  title?: string;
  meetingDays?: string[];
};

type CourseSummary = {
  id: string;
  title: string;
  schedule: string;
};

export function toCourseSummary(response: CourseResponse): CourseSummary {
  return {
    id: response.id,
    title: response.title || 'Untitled course',
    schedule: response.meetingDays?.join(', ') || 'Schedule not posted'
  };
}
```

Test the normal case and the fallback case. The fallback case is often where production bugs hide.

## Component Testing

Component tests should interact with the page the way a user does. Prefer accessible queries such as role, label, and text.

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LessonStatePanel } from '../examples/component-design/LessonStatePanel';

test('marks the lesson as started', async () => {
  render(
    <LessonStatePanel
      title="React Hooks"
      status="not-started"
      onStart={jest.fn()}
    />
  );

  await userEvent.click(screen.getByRole('button', { name: /start/i }));
  expect(screen.getByText(/React Hooks/i)).toBeInTheDocument();
});
```

The exact imports will vary by repository setup. The important idea is stable: render the component, perform a user action, and assert visible behavior.

## Testing Loading, Empty, And Error States

Every provider-backed Experience UI should have intentional states.

| State | What To Prove |
| --- | --- |
| Loading | The user sees that work is in progress and cannot accidentally submit stale data. |
| Empty | The user gets a clear message when no records match. |
| Success | The expected data appears in the expected order and format. |
| Error | The user sees a recoverable message and sensitive details stay out of the UI. |
| Unauthorized | The UI does not expose controls or data the user should not see. |

Testing only the success path creates a brittle application. Most operational incidents happen in edge states.

## Mocking APIs

Mock at the boundary closest to the behavior being tested.

- For pure mapping tests, pass sample objects directly.
- For component tests, mock the provider function or hook.
- For integration tests, mock HTTP responses or API client methods.
- For end-to-end tests, prefer stable test data in a controlled environment.

Do not put secrets, real tokens, or production identifiers in tests. Use representative fake data.

## Accessibility Testing

Accessibility is part of quality, not a separate nice-to-have review.

Include checks for:

- Keyboard navigation.
- Visible focus state.
- Meaningful button and link names.
- Form labels and error messages.
- Color contrast.
- Heading order.
- Screen-reader behavior for loading and error states.

Automated tools can catch many issues, but they cannot prove that the workflow makes sense. Pair automated checks with a short manual keyboard pass.

## Manual Regression Plan

For each feature, write a compact manual test plan. It should be specific enough that a teammate can run it without asking the original developer what "test the page" means.

Minimum useful test plan:

| Area | Scenario | Expected Result | Evidence |
| --- | --- | --- | --- |
| Card | Card loads on the Experience dashboard | Title, summary, and open action appear | Screenshot |
| Page | Page opens from card | Correct chapter or default page appears | Screenshot |
| Data | Provider returns records | Records render with mapped labels | Screenshot or log |
| Empty | Provider returns no records | Empty state appears | Screenshot |
| Error | Provider fails | User-safe error appears | Screenshot |
| Accessibility | Keyboard-only navigation | Focus order is logical | Notes |

## Done Means Tested

A story is not done because the happy path worked once on a developer machine. A story is ready for review when the evidence is attached.

Definition of done for testing:

- Automated tests or documented reason they are not appropriate.
- Manual smoke test steps and result.
- Accessibility check result.
- Browser or Experience environment used.
- Test data source.
- Known gaps or residual risk.

## Exercise

Choose one existing component or planned training-guide feature. Write a test plan that includes:

- One unit test.
- One component test.
- One provider or API failure scenario.
- One keyboard accessibility check.
- One manual smoke test in Experience.

## Review Questions

1. Why should mapping logic be tested outside React when possible?
2. What is the difference between an empty state and an error state?
3. Why are accessible queries useful in component tests?
4. What evidence should be attached to a pull request before review?




# 21. Debugging and Troubleshooting

## Purpose

Teach a repeatable debugging workflow for React, Experience, build, and API issues.

## Learning Objectives

- Reproduce issues with the smallest useful case.
- Separate UI, data, build, configuration, and platform problems.
- Use logs and browser tools effectively.
- Write actionable troubleshooting notes.

## Planned Sections

- Reproduction.
- Console and network inspection.
- React component inspection.
- Build failures.
- API failures.
- Experience configuration issues.
- Escalation notes.

## Debugging Mindset

Debugging is controlled narrowing. Resist the urge to change three things at once. A good debugging session turns a vague symptom into a specific failing condition with evidence.

Useful questions:

- What changed?
- Who is affected?
- Can the issue be reproduced?
- Does the failure happen in the card, the page, the provider, the browser, the build, or the platform configuration?
- What is the smallest case that still fails?

Write down what you tested. Future you, support staff, and reviewers all benefit from a short trail of evidence.

## Reproduce First

Before editing code, reproduce the issue.

Capture:

- Environment or tenant.
- Browser and version.
- User role or test identity.
- Route or card location.
- Exact steps.
- Expected behavior.
- Actual behavior.
- Console errors.
- Network request status and response shape.

If the issue cannot be reproduced, treat that as a finding. Add logging, ask for a screenshot, or request exact steps rather than guessing.

## Classify The Failure

Most Experience issues fall into a small number of buckets.

| Symptom | Likely Area | First Check |
| --- | --- | --- |
| Blank card | Runtime exception or registration issue | Browser console and extension/card registration |
| Page does not open | Route or page registration | `extension.js`, router basename, page route |
| Data never loads | Provider, token, or network issue | Network tab, provider logs, API response |
| User sees wrong data | Mapping, identity, authorization, or tenant issue | DTO mapper and provider query inputs |
| Build fails | Dependency, syntax, or lint issue | First compiler error, package versions |
| Works locally but not in Experience | Platform context or environment config | Extension config and tenant-specific settings |

Classification keeps the team from debugging the wrong layer.

## Browser Tools

Use the browser developer tools deliberately.

Console:

- Look for the first error, not the longest cascade.
- Expand stack traces.
- Check whether warnings point to missing props, invalid DOM attributes, or hook misuse.

Network:

- Confirm the request URL.
- Confirm method, status, and timing.
- Inspect request payload and response shape.
- Check whether the response is an application error inside a `200` response.

Application/storage:

- Confirm local configuration only when the app intentionally uses it.
- Do not store or inspect secrets casually.
- Clear local storage only when it is part of the reproduction plan.

## React Troubleshooting

Common React problems:

- State is duplicated instead of derived.
- Effects run too often because dependencies are unstable.
- Effects do not run because dependencies are missing.
- A component renders before async data exists.
- A list uses unstable keys.
- A handler closes over stale state.

When debugging React, add temporary logs at state boundaries rather than throughout the render body. Remove debugging logs before review unless they are intentionally part of operational logging.

## Provider And API Troubleshooting

Separate the UI contract from the provider contract.

Check these in order:

1. Does the UI call the expected provider function?
2. Does the provider receive the expected input?
3. Does the provider call the expected route or client?
4. Does the response match the expected schema?
5. Does the adapter map the response into the DTO the UI expects?
6. Does the UI handle the DTO state correctly?

If a provider response changed, fix the adapter or schema boundary. Do not scatter raw provider fields through components.

## Build Failures

Build failures can be noisy. Start with the first actual error.

Common categories:

- Missing package or wrong package version.
- Import path typo.
- Unsupported syntax for the configured toolchain.
- TypeScript mismatch.
- Lint rule violation.
- Case-sensitive path mismatch that works on Windows but fails elsewhere.

After fixing a build error, rerun the smallest relevant validation first. Then run the broader build before handing off.

## Experience Configuration Issues

Some failures are caused by registration or platform configuration rather than component code.

Check:

- `extension.js` card and page names.
- Source paths.
- Route definitions.
- Page basename handling.
- Extension deployment target.
- Tenant-specific config.
- Required environment values.
- User role and visibility configuration.

Keep local assumptions out of user-facing guidance. End users should not need repository paths or developer scripts to understand a card or page.

## Troubleshooting Note Template

Use this format when handing off an unresolved issue:

| Field | Notes |
| --- | --- |
| Summary | One sentence describing the symptom |
| Impact | Who is affected and how |
| Environment | Tenant, browser, user role, build version |
| Steps | Numbered reproduction steps |
| Expected | What should happen |
| Actual | What happened |
| Evidence | Screenshots, console, network status, logs |
| Ruled out | Things already checked |
| Suspected area | UI, provider, API, config, platform, data |
| Next action | Specific owner and next test |

## Exercise

Take a fictional bug report: "The training page opens, but no chapters appear." Write:

- Three reproduction questions.
- Three possible failure buckets.
- The first two files or tools you would inspect.
- The evidence you would attach to the troubleshooting note.

## Review Questions

1. Why is reproduction more valuable than guessing?
2. What is the difference between a UI mapping bug and a provider response bug?
3. Why should provider details stay behind adapters?
4. What belongs in an escalation note?




# 22. Git and Code Review

## Purpose

Teach branch, commit, pull request, and review practices that keep changes understandable.

## Learning Objectives

- Keep changes small and reviewable.
- Write useful commit messages.
- Prepare clear pull requests.
- Respond to review comments constructively.
- Choose an appropriate merge strategy.

## Planned Sections

- Branching.
- Commits.
- Pull requests.
- Review etiquette.
- Resolving comments.
- Merge strategies.
- Documentation expectations.

## Why Workflow Matters

Git is not only version control. It is how a team explains why the product changed.

A good branch and pull request should let a reviewer answer:

- What problem is being solved?
- Which files changed and why?
- How was it validated?
- What risks remain?
- What should be reviewed most carefully?

If a reviewer has to reconstruct the intent from scattered changes, the pull request is doing too little communication.

## Branching

Use branch names that describe the work, not the person.

Examples:

- `feature/training-guide-page-content`
- `fix/card-empty-state`
- `docs/testing-chapter`
- `chore/update-validation-scripts`

Keep branches focused. A branch that changes UI behavior, refactors providers, rewrites docs, and upgrades dependencies is difficult to review safely.

## Commits

Commits should be meaningful checkpoints.

Good commit messages:

- `Add generated manual content for Experience page`
- `Draft testing and troubleshooting chapters`
- `Validate companion TypeScript examples`

Weak commit messages:

- `updates`
- `stuff`
- `fix`
- `more changes`

A useful commit usually contains one coherent idea. It does not need to be tiny, but it should be explainable.

## Pull Requests

A pull request is a review packet.

Include:

- Summary of the change.
- Why the change is needed.
- Files or areas most worth reviewing.
- Validation commands and results.
- Screenshots or notes for UI changes.
- Known limitations.
- Rollback or follow-up notes when relevant.

For Experience UI, include evidence for both the card and the page when both are affected.

## Review Stance

Review code for behavior and maintainability, not personal style.

Look for:

- Bugs or regressions.
- Missing loading, empty, or error states.
- Accessibility issues.
- Provider contract leakage into UI components.
- Duplicated logic that is likely to drift.
- Missing validation evidence.
- Documentation that no longer matches behavior.

Avoid review comments that only express preference without a reason. If a suggestion is optional, mark it as optional.

## Responding To Review

Treat review as part of the work, not an interruption.

Good responses:

- "Fixed in the latest commit."
- "Good catch. I added the missing empty state and updated the test plan."
- "I left this as-is because the existing component pattern in this repo uses the same approach."
- "I opened a follow-up task because this requires a provider contract change."

If you disagree, explain the tradeoff with evidence. Do not turn the thread into a debate about ownership.

## Merge Readiness

Before merge, confirm:

- The branch is up to date enough for the team standard.
- Required checks pass.
- Review comments are resolved or intentionally deferred.
- Release notes are updated when user-visible behavior changed.
- No debug logs, test-only data, or secrets are included.
- The deployment or rollback note is clear when production behavior changes.

## Documentation Expectations

Documentation should move with behavior.

Update docs when:

- The user workflow changes.
- A new configuration value is required.
- Provider behavior changes.
- Validation commands change.
- The troubleshooting path changes.
- A new limitation or institution-specific assumption is discovered.

For this training guide, the Markdown files under `book/` are the source of truth. The Experience page must be regenerated after content changes so learners see the same material in the UI.

## Pull Request Checklist

| Area | Question |
| --- | --- |
| Scope | Is the change focused enough to review? |
| Behavior | Does the summary explain the user-visible effect? |
| Validation | Are commands and manual checks listed? |
| UI | Are screenshots or notes included? |
| Risk | Are residual risks called out? |
| Docs | Did source docs and generated content stay in sync? |

## Exercise

Write a pull request description for a change that adds a new Experience card page. Include:

- Summary.
- Validation.
- Reviewer focus.
- Risks.
- Rollback note.

Then compare it against the pull request template in the appendices.

## Review Questions

1. Why should a branch stay focused?
2. What makes a commit message useful?
3. What is the difference between a blocking review comment and an optional suggestion?
4. Why should documentation be updated in the same change as behavior?




# 23. Deployment and Release Management

## Purpose

Teach release preparation, approvals, versioning, rollback planning, and post-deployment validation.

## Learning Objectives

- Explain build and environment configuration.
- Prepare release notes.
- Plan deployment approval and rollback.
- Validate production behavior after release.

> **Institution-specific input required:** Document the approved deployment path, approval roles, rollback process, and release communication process.

## Release Thinking

Deployment is not the moment development ends. It is the moment risk changes shape.

Before release, the risk is mostly whether the change works. After release, the risk is whether users, support teams, data owners, and platform administrators can operate it reliably.

A good release process makes these things explicit:

- What is changing?
- Who approved it?
- What environment is targeted?
- What configuration is required?
- How will success be verified?
- How will the change be rolled back if needed?
- Who owns support after release?

## Build And Environment Configuration

Each release should identify the exact source and build output being deployed.

Track:

- Git branch or commit.
- Package version.
- Build command.
- Target tenant or environment.
- Required extension configuration.
- API/provider endpoints.
- Feature flags or toggles.
- Institution-specific secrets or credentials managed outside the frontend bundle.

Secrets must not be committed into the repository or shipped inside browser code. If the application needs server-side access to protected APIs, keep those credentials behind an approved backend, Data Connect, API Designer action, or institutional service boundary.

## Release Notes

Release notes should be short, concrete, and useful.

Include:

| Field | Example |
| --- | --- |
| Version | `2026.07.30.1` |
| Summary | Adds a training guide page generated from Markdown chapters |
| User impact | Learners can open the card and read chapters in Experience |
| Admin impact | Extension registration changed from sample card to training guide card |
| Validation | Lint, build, docs validation, manual smoke test |
| Rollback | Redeploy previous extension version |
| Known issues | Institution-specific deployment details are still required |

Do not bury risk in vague phrases like "minor updates." If the change affects users, say how.

## Approval Path

The approval path depends on institution policy. At minimum, identify:

- Product owner.
- Technical owner.
- Data owner.
- Security or privacy reviewer.
- Accessibility reviewer when the workflow is user-facing.
- Release approver.
- Support owner.

Some small documentation-only releases may need lightweight approval. Provider, authentication, or production-data changes require more careful review.

## Rollback Planning

Rollback is easiest when it is planned before deployment.

Document:

- Previous known-good version.
- Exact rollback command or platform process.
- Configuration values that changed.
- Data changes that cannot be automatically reversed.
- Who can authorize rollback.
- How users and support teams will be notified.

If a release includes database or provider-side changes, rollback may require more than redeploying the frontend.

## Post-Deployment Validation

After deployment, validate production behavior directly.

Minimum checks:

- Card appears for the expected audience.
- Page opens from the card.
- Primary workflow succeeds.
- Empty and error states remain user-safe.
- Data comes from the expected tenant or provider.
- Browser console has no new runtime errors.
- Support contact and ownership information are recorded.

Capture evidence immediately. A release note without validation evidence is incomplete.

## Release Communication

Communication should match impact.

For small internal releases:

- Notify the product owner and support owner.
- Summarize what changed.
- Include validation status and known issues.

For broader user-facing releases:

- Provide user-facing summary text.
- Confirm timing.
- Include support path.
- Clarify whether old behavior remains available.

## Exercise

Prepare a release checklist for this training guide extension. Include:

- Build command.
- Target environment.
- Approvers.
- Manual smoke tests.
- Rollback plan.
- Known issues.

Use the deployment and production-readiness appendices as starting points.

## Review Questions

1. Why should rollback be planned before deployment?
2. What is the difference between build configuration and tenant configuration?
3. Why should release notes include user impact?
4. What evidence should be captured after deployment?




# 24. Monitoring and Maintenance

## Purpose

Teach how to keep an Experience application healthy after release.

## Learning Objectives

- Define application ownership.
- Identify monitoring and logging needs.
- Plan support intake and triage.
- Schedule dependency and documentation reviews.

> **Institution-specific input required:** Document monitoring tools, support queue ownership, and service-level expectations.

## Maintenance Is Product Work

An Experience extension needs ownership after launch. Without ownership, small issues become institutional memory instead of documented work.

Maintenance includes:

- Monitoring whether the application is healthy.
- Responding to support issues.
- Reviewing dependencies and platform compatibility.
- Updating documentation.
- Retiring or replacing features that no longer serve users.

The goal is not to watch everything constantly. The goal is to know who responds when something changes.

## Ownership Model

Every application should have named owners.

| Role | Responsibility |
| --- | --- |
| Product owner | Decides priorities, user impact, and acceptance |
| Technical owner | Maintains code, dependencies, and deployment path |
| Data owner | Confirms data meaning, access rules, and source behavior |
| Support owner | Triage user issues and route incidents |
| Security/privacy contact | Reviews sensitive data and access concerns |
| Accessibility contact | Reviews user-facing accessibility concerns |

One person may fill more than one role, but the roles should still be explicit.

## Monitoring Signals

Monitoring should focus on signals that indicate user impact.

Useful signals:

- Card or page load failures.
- Provider/API error rate.
- Slow response time.
- Authentication or authorization failures.
- Empty results where data is expected.
- Build or deployment failures.
- User support tickets.
- Browser console errors reported during smoke testing.

The exact tools are institution-specific. The habit is portable: define the signal, owner, threshold, and response.

## Logging Guidance

Logs should help troubleshoot without exposing sensitive information.

Good logs:

- Name the failing operation.
- Include correlation or request identifiers when available.
- Include safe status codes or error categories.
- Avoid personally identifiable information unless explicitly approved and protected.
- Avoid tokens, secrets, full payloads, and unnecessary student or employee data.

Browser logs are visible to users. Treat them as public.

## Support Triage

Support intake should classify issues quickly.

| Question | Why It Matters |
| --- | --- |
| Who is affected? | Determines severity and role-specific access concerns |
| What changed recently? | Points to releases, configuration, or data changes |
| Can it be reproduced? | Separates intermittent from deterministic failures |
| Is data wrong or missing? | May require data-owner review |
| Is access wrong? | May require security or role configuration review |
| Is the workaround clear? | Reduces user impact while the fix is prepared |

Write the result into the support ticket or troubleshooting note.

## Dependency Reviews

Schedule dependency reviews rather than waiting for emergency upgrades.

Review:

- React and build tooling compatibility.
- Ellucian SDK and PATH Design System package versions.
- Security advisories.
- Deprecated APIs.
- Test and lint tool versions.
- Documentation that references version-sensitive behavior.

Run the repository's existing validation commands after dependency changes. For Experience dependency changes, also perform a card/page smoke test in the target runtime.

## Documentation Reviews

Documentation drifts unless it has an owner.

Review:

- README setup steps.
- Manual chapters.
- Appendices and templates.
- Deployment and rollback notes.
- Support contacts.
- Known issues.
- Institution-specific placeholders.

For this repository, regenerate the page content after changing `book/*.md` so the in-app reader matches the source manual.

## Maintenance Cadence

A simple cadence is enough for many small applications.

| Cadence | Activity |
| --- | --- |
| Each release | Validate build, docs, smoke tests, release notes |
| Monthly | Review support tickets and recurring issues |
| Quarterly | Review dependencies, owners, and documentation |
| Annually | Reconfirm product fit, data ownership, and retirement plan |

## Retirement Planning

Some applications should eventually be retired.

Consider retirement when:

- The institutional process changed.
- The upstream platform now provides the feature.
- The data source is no longer reliable.
- The support cost exceeds the value.
- Ownership no longer exists.

Retirement should include communication, data handling, and removal from Experience.

## Exercise

Create an ownership and maintenance record for one Experience extension. Include:

- Product owner.
- Technical owner.
- Data owner.
- Support queue or contact.
- Monitoring signals.
- Review cadence.
- Known risks.

## Review Questions

1. Why is ownership part of production readiness?
2. What makes a log message useful and safe?
3. Why should dependency reviews be scheduled?
4. When should an application be retired instead of maintained?




# 25. Capstone Project

## Purpose

Give the learner a production-style project that combines scoping, design, implementation, testing, review, and deployment documentation.

## Scenario

Build an Ellucian Experience training-status extension for a fictional institutional training program.

The first release should help an authenticated employee understand whether they have assigned training that needs attention. The card should act as a compact dashboard index. The page should provide the deeper workflow or reading surface. The implementation may use mocked data, but it must be structured as if a real provider or institutional API will later supply the data.

The capstone is not only a coding exercise. It is a complete delivery exercise.

## Learner Must Produce

- Project intake and scope.
- Data source and risk assessment.
- Technical design.
- React-based Experience card or application.
- API integration with loading, empty, and error states.
- PATH-aligned accessible UI.
- Tests and manual validation notes.
- Pull request.
- Deployment documentation.
- Final demonstration.

## Functional Requirements

The application must include:

- An Experience card that summarizes training status.
- A page opened from the card.
- At least three data states: assigned training, no assigned training, and provider error.
- A stable DTO shape between provider logic and UI components.
- At least one reusable component.
- Accessible button, link, and heading structure.
- User-safe error messaging.
- A clear owner/support note in release documentation.

Optional extensions:

- Filter training by status.
- Show due-soon training separately.
- Add a manager view only if authorization and privacy assumptions are documented.
- Persist local learning progress for the training guide itself.

## Required Documentation

The capstone submission must include:

| Artifact | Purpose |
| --- | --- |
| Project intake | Explains problem, users, owners, scope, and constraints |
| Feature inventory | Separates required, deferrable, nice-to-have, and out-of-scope work |
| Technical design | Defines component structure, data flow, provider boundary, states, and risks |
| API assessment | Documents source system assumptions, DTO fields, and security concerns |
| Test plan | Records automated and manual validation evidence |
| Pull request notes | Gives reviewers summary, validation, screenshots, risks, and rollback |
| Deployment checklist | Prepares release, post-deployment validation, and ownership |

Use the appendix templates as starting points.

## Implementation Expectations

The code should follow the repository patterns used throughout this guide:

- Keep card behavior compact.
- Put deeper content or workflow on the page.
- Keep provider details out of presentational components.
- Render loading, empty, success, and error states intentionally.
- Use PATH-aligned components and spacing where available.
- Avoid exposing secrets or raw provider payloads in browser UI.
- Prefer readable components over clever abstractions.

## Suggested Milestones

| Milestone | Evidence |
| --- | --- |
| Scope approved | Completed intake and feature inventory |
| Design approved | Technical design and API assessment |
| UI skeleton | Card and page render with mock data |
| Provider boundary | DTO mapper and mocked provider states |
| Quality pass | Tests, manual checks, accessibility notes |
| Review ready | Pull request template completed |
| Release ready | Deployment and ownership documents completed |

## Demonstration

The final demonstration should be short and concrete.

Show:

1. The card on the dashboard.
2. The page opened from the card.
3. The success state.
4. The empty state.
5. The error state.
6. The test plan and validation evidence.
7. The release and support plan.

Do not rely on verbal explanation alone. Show the evidence.

## Mentor Review

Use the capstone rubric in the appendices before marking the training complete.

## Review Questions

1. Which part of the capstone proves readiness to build?
2. Which part proves readiness to review?
3. Which part proves readiness to release?
4. What capstone evidence would help a future maintainer most?




# 26. Continuing Education

## Purpose

Help developers keep learning after the formal training path ends.

## Learning Objectives

- Track official documentation changes.
- Revisit accessibility, security, and testing practices.
- Share lessons learned from production support.
- Contribute improvements back to the manual.

## Planned Sections

- Documentation watch list.
- Internal knowledge sharing.
- Maintenance cadence.
- Advanced topics.

## Learning Does Not End At Release

React, Ellucian Experience, design systems, security practices, and institutional APIs all change over time. A developer who finishes this manual should leave with habits for continued learning, not the impression that the stack is fixed.

The best continuing education is tied to real work:

- Read release notes when dependencies change.
- Review production incidents for patterns.
- Update examples when the platform changes.
- Pair with teammates on unfamiliar parts of the system.
- Turn hard-won troubleshooting notes into reusable documentation.

## Documentation Watch List

Track documentation that can affect build decisions.

| Source | Why It Matters |
| --- | --- |
| React documentation | Hooks, rendering behavior, and framework guidance |
| Material UI documentation | Component APIs, theming, accessibility, and migration notes |
| Ellucian PATH Design System | Experience-aligned UI components and design guidance |
| Ellucian Developer Community samples | Extension structure and platform examples |
| Institution API catalog | Local provider contracts, owners, and auth expectations |
| Security standards and institutional policy | Token handling, sensitive data, privacy, and incident response |

Version-sensitive claims should be verified near the time of implementation.

## Internal Knowledge Sharing

Make learning visible.

Useful practices:

- Monthly walkthrough of one production issue and how it was resolved.
- Short demos of new extension patterns.
- Shared review of accessibility findings.
- Pairing sessions for provider integration.
- Rotating ownership of manual improvements.

A five-minute note after solving a real problem may be more valuable than a long meeting with no artifact.

## Maintenance Cadence

Use a lightweight cadence:

| Cadence | Activity |
| --- | --- |
| Each project | Add or update examples that reflect the pattern used |
| Monthly | Review support tickets and recurring developer questions |
| Quarterly | Review dependency versions, docs, and validation scripts |
| Annually | Revisit training path, capstone, and institution-specific sections |

## Advanced Topics

After completing the guide, learners can go deeper into:

- Advanced TypeScript modeling.
- Testing strategy and test data design.
- Performance profiling.
- Accessibility testing with assistive technology.
- API Designer and Data Connect patterns.
- Schema governance.
- Observability and incident response.
- Dependency migration planning.
- Secure frontend/backend boundaries.

Each advanced topic should still produce an artifact: example code, a checklist, a design note, or a troubleshooting guide.

## Contributing Back To The Manual

When a developer learns something that would help the next learner, update the manual.

Good contributions:

- Clarify a confusing explanation.
- Add a realistic example.
- Add a missing error state.
- Update a version-sensitive statement.
- Add a checklist item after a production lesson.
- Replace a placeholder with approved institution-specific guidance.

Keep changes focused and validate the generated Experience page content after Markdown edits.

## Review Questions

1. Why should version-sensitive claims be rechecked before implementation?
2. What makes a production support lesson useful for future training?
3. How can a team keep this manual from becoming stale?
4. Which advanced topic would most improve your readiness for the next project?




# Accessibility Checklist

- Interactive controls have accessible names.
- Keyboard users can reach and operate controls.
- Focus order matches visual order.
- Error messages are visible and associated with fields where relevant.
- Text contrast meets institutional standards.
- Responsive layouts do not overlap or hide content.

## Manual Keyboard Pass

| Check | Result | Notes |
| --- | --- | --- |
| Tab reaches every interactive element | | |
| Shift+Tab reverses through the same path | | |
| Enter or Space activates buttons | | |
| Escape closes dismissible overlays | | |
| Focus is visible at all times | | |

## Content And Structure

| Check | Result | Notes |
| --- | --- | --- |
| Page has a logical heading order | | |
| Buttons and links describe their action | | |
| Error messages explain recovery | | |
| Loading state is perceivable | | |
| Tables have meaningful headers | | |

## Responsive Layout

| Viewport | Result | Notes |
| --- | --- | --- |
| Mobile | | |
| Tablet | | |
| Desktop | | |




# API Assessment Template

| Question | Answer |
| --- | --- |
| API owner | |
| Documentation URL | |
| Authentication | |
| Authorization | |
| Rate limits | |
| Data classification | |
| Error contract | |
| Test environment | |

## DTO Proposal

| UI Field | Source Field | Required | Fallback | Notes |
| --- | --- | --- | --- | --- |
| | | Yes | | |

## Operations

| Operation | Method or Tool | Input | Output | Owner |
| --- | --- | --- | --- | --- |
| Read records | | | | |
| Submit action | | | | |

## Security Review

- Secrets stay server-side:
- Least-privilege scope:
- Authorization decision point:
- Audit/logging expectation:
- Sensitive data handling:

## Open Questions

| Question | Owner | Needed By | Status |
| --- | --- | --- | --- |
| | | | |




# Application Ownership and Maintenance

| Area | Owner | Backup | Review Cadence | Notes |
| --- | --- | --- | --- | --- |
| Product ownership | | | Quarterly | |
| Technical ownership | | | Quarterly | |
| Data ownership | | | Quarterly | |
| Support ownership | | | Quarterly | |
| Security/privacy | | | Semiannual | |
| Accessibility | | | Semiannual | |
| Documentation | | | Quarterly | |

## Monitoring Signals

| Signal | Tool or Source | Threshold | Owner | Response |
| --- | --- | --- | --- | --- |
| Card/page load failure | | | | |
| Provider/API error rate | | | | |
| Support tickets | | | | |
| Deployment failure | | | | |

## Review Log

| Date | Reviewer | Area Reviewed | Findings | Follow-Up |
| --- | --- | --- | --- | --- |
| | | | | |




# Capstone Rubric

Use this rubric to decide whether the learner is ready to contribute to a production Experience project with normal team support.

| Area | Exceeds Expectations | Meets Expectations | Needs Revision |
| --- | --- | --- | --- |
| Scoping | Problem, users, owners, risks, assumptions, and non-goals are clear and testable. | Problem, users, risks, and acceptance criteria are clear. | Scope is vague or missing owners. |
| Feature Planning | First release is focused, dependencies are sequenced, and deferrals are justified. | Required, deferrable, nice-to-have, and out-of-scope features are separated. | Everything is treated as required or priorities are unexplained. |
| Technical Design | Component, route, provider, DTO, auth, and state boundaries are clear. | Main architecture and data flow are documented. | Design relies on unstated assumptions or raw provider details in UI. |
| Implementation | Card/page behavior is polished, accessible, and resilient across states. | UI states, API integration, and accessibility are handled. | Important states or accessibility behaviors are missing. |
| Testing | Automated and manual evidence match the highest-risk behavior. | Automated or manual tests match the risk. | Validation is unclear or too narrow. |
| Code Review Readiness | Pull request gives reviewers clear focus, evidence, risks, and screenshots. | Pull request includes summary, validation, and reviewer notes. | Reviewer must infer intent or validation. |
| Release Readiness | Deployment, rollback, ownership, monitoring, and support are documented. | Deployment, rollback, and ownership are documented. | Release plan relies on unstated assumptions. |
| Communication | Final demo tells a clear story from problem to release evidence. | Final demo shows the card, page, states, and validation. | Demo only shows the happy path or omits evidence. |

## Completion Standard

The capstone is complete when every area meets expectations and no needs-revision item remains unresolved.

## Mentor Notes

- Ask the learner to explain tradeoffs, not just show files.
- Prefer evidence over confidence.
- Distinguish missing institution-specific inputs from missing developer work.
- Record follow-up learning goals for any area that only barely meets expectations.




# Code Review Checklist

- The change solves the stated problem.
- The scope is small enough to review.
- Loading, empty, error, and success states are handled where relevant.
- Components are accessible and keyboard usable.
- API calls are isolated from presentation logic.
- Secrets and institution-specific values are not committed.
- Tests or manual validation match the risk of the change.
- Documentation and status files are updated.

## Reviewer Focus Areas

| Area | Questions |
| --- | --- |
| Behavior | Does the implementation match the acceptance criteria? |
| UI | Does the card stay compact and does the page carry deeper content? |
| Data | Are provider details isolated behind adapters or DTO mapping? |
| Security | Are secrets, tokens, and sensitive data protected? |
| Accessibility | Can keyboard and assistive-technology users complete the workflow? |
| Operations | Are validation, rollback, support, and ownership documented? |

## Review Outcome

| Result | Meaning |
| --- | --- |
| Approve | Ready to merge under the team process |
| Request changes | A blocking issue must be fixed |
| Comment | Non-blocking suggestion or question |
| Follow-up | Acceptable for later work with an owner |




# Deployment Checklist

- Confirm release version and change summary.
- Confirm source branch or commit.
- Confirm build command and build output.
- Confirm target environment or tenant.
- Confirm required configuration values.
- Confirm secrets remain outside browser code.
- Confirm product, technical, data, security, and support approvals as required.
- Confirm rollback steps and previous known-good version.
- Confirm release communication audience.
- Deploy using the approved institutional process.
- Complete post-deployment validation.
- Capture evidence for the card, page, and primary workflow.
- Record release notes, known issues, and support contacts.

> **Institution-specific input required:** Replace this generic checklist with the local Experience deployment procedure.




# Feature Inventory

Use priority values: Required, Deferrable, Nice-to-have, Out of scope.

Use complexity values: Small, Medium, Large.

Use confidence values: Low, Medium, High.

| Feature | User | Value | Priority | Release | Complexity | Confidence | Dependencies | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | Required | Initial | Medium | Medium | | |




# Glossary

## Acceptance Criteria

Specific conditions that must be true before a feature is accepted.

## Adapter

A boundary layer that translates provider or API responses into a stable shape for UI components.

## API Designer

An Ellucian capability often used for controlled API actions or write-oriented workflows, subject to institutional governance.

## Card

An Ellucian Experience dashboard surface intended for compact information or entry into a deeper workflow.

## Data Connect

An Ellucian capability often used for read-heavy data shaping and delivery to Experience extensions.

## Definition of Done

The shared checklist that describes when work is complete enough to release and support.

## DTO

Data transfer object. A stable object shape passed between application layers, usually simpler and safer for UI code than a raw provider response.

## Empty State

The UI shown when a request succeeds but there is no relevant data to display.

## Error State

The UI shown when the application cannot complete the requested work.

## Experience Page

The larger Experience surface used for deeper workflows or reading experiences. In this repository, the page hosts the full training guide.

## PATH Design System

Ellucian's design system used for consistent Experience user interfaces. Component-specific details must be verified against the installed package and current official documentation.

## Provider

Application code that retrieves, prepares, or submits data for UI components.

## Schema Designer

An Ellucian capability used to govern reusable schema or DTO contracts when a shared shape needs explicit ownership.

## Smoke Test

A short validation pass that proves the most important workflow still works in the target environment.

## Technical Spike

A short, time-boxed investigation used to reduce uncertainty before estimating or committing to implementation.

## Tenant

An institution-specific Experience environment or configuration context.

## User-Safe Error

An error message that helps the user recover without exposing secrets, implementation details, stack traces, or sensitive data.




# Post-Deployment Validation

- Confirm the expected card is visible to the target audience.
- Confirm the page opens from the card.
- Confirm API-backed states load as expected.
- Confirm errors are logged or surfaced according to support policy.
- Record validation time, tester, and environment.

## Validation Record

| Field | Value |
| --- | --- |
| Release version | |
| Deployment time | |
| Environment or tenant | |
| Tester | |
| Browser | |
| Test identity or role | |
| Result | |

## Evidence

| Check | Expected | Actual | Evidence Link or Note |
| --- | --- | --- | --- |
| Card visible | Target audience can see the card | | |
| Page opens | Card opens the correct page | | |
| Success state | Expected records display correctly | | |
| Empty state | No-data message appears | | |
| Error state | User-safe error appears | | |
| Console | No new runtime errors | | |

## Follow-Up

| Issue | Severity | Owner | Target Date | Status |
| --- | --- | --- | --- | --- |
| | | | | |




# Production Readiness Checklist

- Acceptance criteria are met.
- Tests and manual validation are complete.
- Loading, empty, error, and unauthorized states are reviewed.
- Security and privacy concerns are reviewed.
- Accessibility checks are complete.
- Data owner has confirmed field meaning and access expectations.
- Deployment and rollback plans are approved.
- Monitoring and support ownership are documented.
- Release notes are drafted.
- Post-deployment validation steps are ready.
- Institution-specific placeholders are resolved or explicitly accepted.




# Project Intake Template

## Request Summary

- Request name:
- Request owner:
- Date:
- Desired release window:
- Current status:

## Problem Definition

Describe the business problem in plain language.

## Stakeholders and Users

- Decision maker:
- Product or process owner:
- Data owner:
- API or platform owner:
- Security/privacy reviewer:
- Support owner:
- Target users:

## Scope

- Required for initial release:
- Important but deferrable:
- Nice-to-have:
- Explicitly out of scope:

## Data and API Assessment

- Data sources:
- API owner:
- Authentication and authorization:
- Rate limits or operational constraints:
- DTO or schema owner:
- Test environment:

## Security, Privacy, and Accessibility

- Sensitive data involved:
- Authorization decision point:
- Privacy review needed:
- Accessibility considerations:

## Risks and Assumptions

| Risk or assumption | Impact | Mitigation | Owner |
| --- | --- | --- | --- |
| | | | |

## Acceptance Criteria

-

## Explicit Non-Goals

- 

## Definition of Done

- Code reviewed.
- Tests and manual checks completed.
- Accessibility reviewed.
- Deployment and rollback plan approved.
- Maintenance owner confirmed.




# Pull Request Template

## Summary

- What changed:
- Why it changed:
- User-visible impact:

## Validation

- Commands run:
- Manual checks:
- Accessibility checks:
- Screenshots or evidence:

## Screenshots or Notes

- Card:
- Page:
- Edge states:

## Risks

- Known limitations:
- Institution-specific assumptions:
- Provider/API contract risks:
- Follow-up work:

## Rollback

- Previous known-good version:
- Rollback steps:
- Configuration values to restore:
- Data changes requiring manual handling:

## Reviewer Focus

- Files or workflows that need close review:
- Questions for reviewers:
- Areas intentionally out of scope:




# Risk Register

Use this register during scoping, implementation, review, and release planning. A risk is not a failure. It is something that could harm delivery, operations, privacy, accessibility, user trust, or maintainability if the team ignores it.

| Risk | Probability | Impact | Mitigation | Owner | Status |
| --- | --- | --- | --- | --- | --- |
| Data source is unavailable in test | Medium | High | Confirm test endpoint and sample records before UI build | Data owner | Open |
| Role rules are unclear | Medium | High | Document authorization decision point before release | Security reviewer | Open |
| Dependency upgrade changes PATH behavior | Low | Medium | Verify installed package exports and smoke test card/page | Technical owner | Open |
| Support owner is not assigned | Medium | Medium | Assign support queue before deployment approval | Product owner | Open |

## Status Values

- Open: risk is known and not yet mitigated.
- Mitigating: an owner is actively reducing the risk.
- Accepted: the team accepts the risk for this release.
- Closed: the risk was removed or resolved.




# Scope Estimation Template

Use this template after the project intake and before implementation. Estimate complexity and confidence separately. A large feature with high confidence is different from a small feature with low confidence.

| Feature | Priority | Complexity | Confidence | Dependencies | Notes |
| --- | --- | --- | --- | --- | --- |
| | Required | Medium | Medium | | |

## Priority Values

- Required: needed for the first release to solve the stated problem.
- Deferrable: valuable, but not required for release one.
- Nice-to-have: useful only after required and deferrable work is stable.
- Out of scope: intentionally excluded from the current effort.

## Complexity Values

- Small: clear pattern, limited files, low integration risk.
- Medium: multiple files or moderate integration uncertainty.
- Large: cross-cutting behavior, new provider contract, security review, or significant unknowns.

## Confidence Values

- High: pattern, owner, data, and validation path are known.
- Medium: one or two assumptions still need confirmation.
- Low: meaningful discovery or a technical spike is required.




# Stakeholder Interview Notes

- Interview date:
- Interviewer:
- Stakeholder:
- Role:

## Goals

- What problem should this solve?
- Who benefits if the project succeeds?
- What decision or workflow should become easier?
- How will success be measured?

## Current Workflow

- Where does the workflow start today?
- Which systems are involved?
- Which steps are manual?
- Where do delays, errors, or confusion happen?

## Pain Points

- What is slow?
- What is risky?
- What is hard to explain to users?
- What creates support tickets?

## Desired Future State

- What should the user see first?
- What should the card summarize?
- What belongs on the page?
- What should happen when there is no data?
- What should happen when an error occurs?

## Constraints

- Required release window:
- Data source limitations:
- Security or privacy constraints:
- Accessibility requirements:
- Support ownership:

## Follow-Up Actions

| Action | Owner | Due Date | Status |
| --- | --- | --- | --- |
| | | | |




# Technical Design Template

## Overview

- Problem:
- First release goal:
- Users:
- Non-goals:

## Architecture

- Card responsibilities:
- Page responsibilities:
- Reusable components:
- Provider or adapter boundaries:
- State ownership:

## Data Sources

- Source system:
- Data owner:
- Fields required:
- Data freshness:
- Test data:
- Sensitive data:

## API Contracts

- Read operations:
- Write operations:
- DTO shape:
- Error response shape:
- Rate limits or operational constraints:

## Authentication and Authorization

- Authentication model:
- Authorization decision point:
- User roles:
- Data visibility rules:
- Secrets handling:

## UI States

- Loading:
- Empty:
- Success:
- Error:
- Unauthorized:
- Offline or timeout:

## Accessibility

- Keyboard navigation:
- Focus management:
- Heading structure:
- Labels and names:
- Color contrast:
- Screen-reader notes:

## Testing Plan

- Unit tests:
- Component tests:
- Provider/API tests:
- Manual smoke tests:
- Accessibility checks:
- Regression areas:

## Deployment and Rollback

- Build command:
- Target environment:
- Required configuration:
- Release approvers:
- Rollback steps:
- Post-deployment validation:

## Open Questions

| Question | Owner | Needed By | Status |
| --- | --- | --- | --- |
| | | | |




# Test Plan Template

## Automated Tests

- Unit tests:
- Component tests:
- Integration tests:
- End-to-end tests:
- Validation command(s):
- Result:

## Manual Tests

- Environment or tenant:
- Browser:
- Test identity or role:
- Scenario 1:
  - Steps:
  - Expected:
  - Result:
- Scenario 2:
  - Steps:
  - Expected:
  - Result:

## Accessibility Checks

- Keyboard navigation:
- Visible focus:
- Button/link names:
- Heading order:
- Color contrast:
- Screen-reader notes:

## Regression Areas

- Card rendering:
- Page routing:
- Provider/API behavior:
- Loading state:
- Empty state:
- Error state:
- Role or permission behavior:

## Test Data

- Source:
- Records used:
- Data owner:
- Sensitive data considerations:

## Sign-Off

| Role | Name | Date | Notes |
| --- | --- | --- | --- |
| Developer | | | |
| Reviewer | | | |
| Product owner | | | |
| Support owner | | | |




# Troubleshooting Reference

## Build Fails

Check dependency installation, Node version, package scripts, and syntax errors first.

| Symptom | First Check | Next Action |
| --- | --- | --- |
| Package command is missing | `package.json` scripts | Check the README and run the closest documented validation command |
| Module cannot be resolved | Import path and installed package | Confirm package installation and exact export name |
| Syntax or lint error | First compiler/lint error | Fix the first real error before chasing cascades |
| Build works locally but not elsewhere | Node version and line endings | Confirm `.nvmrc`, `engines`, and generated files |

## Extension Does Not Appear

Confirm the extension was uploaded, enabled, configured, and assigned in the approved Experience environment.

> **Institution-specific input required:** Add local setup screens, support queues, and escalation contacts.

## Page Does Not Open

| Symptom | First Check | Next Action |
| --- | --- | --- |
| Card renders but page fails | Page route and router basename | Confirm `extension.js` page route and router setup |
| Wrong page title | Page control hook | Confirm the page component calls the expected page-title control |
| Blank page | Browser console | Inspect the first runtime exception |

## Data Does Not Load

| Symptom | First Check | Next Action |
| --- | --- | --- |
| Loading never ends | Provider promise resolution | Confirm success and failure paths both settle state |
| Empty state appears unexpectedly | Provider response and DTO mapper | Confirm test data and field mapping |
| Error message exposes details | Error rendering component | Replace stack traces or raw payloads with user-safe copy |

## Escalation Note

When escalating, include environment, user role, reproduction steps, expected result, actual result, console/network evidence, and what has already been ruled out.




# Unresolved Placeholders

This appendix records inputs that must come from the institution before the manual can be treated as fully localized. These are not implementation failures. They are governance, ownership, tenant, API, and support details that cannot be invented safely.

| Area | Needed Input | Current Status | Owner |
| --- | --- | --- | --- |
| Title page | Institution name, owning team, document owner, review cadence, distribution audience | Needed | Institution training owner |
| Experience setup | Approved tenants, card management process, role assignment, upload process | Needed | Experience administrator |
| Extension token handling | Request, renewal, storage, rotation, and revocation process | Needed | Platform/security owner |
| Data/API catalog | Approved APIs, Data Connect pipelines, API Designer routes, Schema Designer schemas | Needed | API/platform owner |
| Security and privacy | Identity provider, scopes, token lifetime, audit, incident response | Needed | Security/privacy reviewer |
| Deployment | Approval path, release communication, rollback process, production validation owner | Needed | Release owner |
| Support | Monitoring tools, support queue, escalation contacts, service expectations | Needed | Support owner |
| Publisher value | Final publisher value for `extension.js` | Needed | Institution extension owner |

## How To Close A Placeholder

1. Confirm the answer with the institutional owner.
2. Update the relevant chapter or appendix.
3. Regenerate the Experience page content.
4. Run documentation validation.
5. Record the change in project status.

## Accepted Generic Guidance

Some sections may intentionally remain generic if the institution wants the manual to teach a pattern rather than document a local procedure. When that happens, mark the item as accepted generic guidance and name the approver.




