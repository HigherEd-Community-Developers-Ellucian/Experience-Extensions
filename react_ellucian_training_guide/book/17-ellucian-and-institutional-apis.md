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
