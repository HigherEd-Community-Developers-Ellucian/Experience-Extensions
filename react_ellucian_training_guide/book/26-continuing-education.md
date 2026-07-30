# 26. Continuing Education

## Purpose

Help developers keep learning after the formal training path ends.

## Learning Objectives

- Track official documentation changes.
- Revisit accessibility, security, and testing practices.
- Share lessons learned from production support.
- Contribute improvements back to the manual.

## Planned Sections

- Documentation watch list.
- Internal knowledge sharing.
- Maintenance cadence.
- Advanced topics.

## Learning Does Not End At Release

React, Ellucian Experience, design systems, security practices, and institutional APIs all change over time. A developer who finishes this manual should leave with habits for continued learning, not the impression that the stack is fixed.

The best continuing education is tied to real work:

- Read release notes when dependencies change.
- Review production incidents for patterns.
- Update examples when the platform changes.
- Pair with teammates on unfamiliar parts of the system.
- Turn hard-won troubleshooting notes into reusable documentation.

## Documentation Watch List

Track documentation that can affect build decisions.

| Source | Why It Matters |
| --- | --- |
| React documentation | Hooks, rendering behavior, and framework guidance |
| Material UI documentation | Component APIs, theming, accessibility, and migration notes |
| Ellucian PATH Design System | Experience-aligned UI components and design guidance |
| Ellucian Developer Community samples | Extension structure and platform examples |
| Institution API catalog | Local provider contracts, owners, and auth expectations |
| Security standards and institutional policy | Token handling, sensitive data, privacy, and incident response |

Version-sensitive claims should be verified near the time of implementation.

## Internal Knowledge Sharing

Make learning visible.

Useful practices:

- Monthly walkthrough of one production issue and how it was resolved.
- Short demos of new extension patterns.
- Shared review of accessibility findings.
- Pairing sessions for provider integration.
- Rotating ownership of manual improvements.

A five-minute note after solving a real problem may be more valuable than a long meeting with no artifact.

## Maintenance Cadence

Use a lightweight cadence:

| Cadence | Activity |
| --- | --- |
| Each project | Add or update examples that reflect the pattern used |
| Monthly | Review support tickets and recurring developer questions |
| Quarterly | Review dependency versions, docs, and validation scripts |
| Annually | Revisit training path, capstone, and institution-specific sections |

## Advanced Topics

After completing the guide, learners can go deeper into:

- Advanced TypeScript modeling.
- Testing strategy and test data design.
- Performance profiling.
- Accessibility testing with assistive technology.
- API Designer and Data Connect patterns.
- Schema governance.
- Observability and incident response.
- Dependency migration planning.
- Secure frontend/backend boundaries.

Each advanced topic should still produce an artifact: example code, a checklist, a design note, or a troubleshooting guide.

## Contributing Back To The Manual

When a developer learns something that would help the next learner, update the manual.

Good contributions:

- Clarify a confusing explanation.
- Add a realistic example.
- Add a missing error state.
- Update a version-sensitive statement.
- Add a checklist item after a production lesson.
- Replace a placeholder with approved institution-specific guidance.

Keep changes focused and validate the generated Experience page content after Markdown edits.

## Review Questions

1. Why should version-sensitive claims be rechecked before implementation?
2. What makes a production support lesson useful for future training?
3. How can a team keep this manual from becoming stale?
4. Which advanced topic would most improve your readiness for the next project?
