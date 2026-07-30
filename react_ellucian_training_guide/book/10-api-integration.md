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
