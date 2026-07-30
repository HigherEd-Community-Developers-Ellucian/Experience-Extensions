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
