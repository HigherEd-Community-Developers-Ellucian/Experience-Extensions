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
