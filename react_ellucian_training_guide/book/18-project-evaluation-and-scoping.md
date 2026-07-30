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
