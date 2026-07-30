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
