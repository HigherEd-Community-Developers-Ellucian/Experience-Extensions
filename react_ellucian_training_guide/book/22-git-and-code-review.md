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
