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
