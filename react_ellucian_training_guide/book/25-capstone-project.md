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
