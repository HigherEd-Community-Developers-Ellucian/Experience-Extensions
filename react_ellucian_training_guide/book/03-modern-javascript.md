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
