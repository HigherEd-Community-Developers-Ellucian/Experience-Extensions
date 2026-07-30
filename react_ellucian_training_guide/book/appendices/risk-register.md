# Risk Register

Use this register during scoping, implementation, review, and release planning. A risk is not a failure. It is something that could harm delivery, operations, privacy, accessibility, user trust, or maintainability if the team ignores it.

| Risk | Probability | Impact | Mitigation | Owner | Status |
| --- | --- | --- | --- | --- | --- |
| Data source is unavailable in test | Medium | High | Confirm test endpoint and sample records before UI build | Data owner | Open |
| Role rules are unclear | Medium | High | Document authorization decision point before release | Security reviewer | Open |
| Dependency upgrade changes PATH behavior | Low | Medium | Verify installed package exports and smoke test card/page | Technical owner | Open |
| Support owner is not assigned | Medium | Medium | Assign support queue before deployment approval | Product owner | Open |

## Status Values

- Open: risk is known and not yet mitigated.
- Mitigating: an owner is actively reducing the risk.
- Accepted: the team accepts the risk for this release.
- Closed: the risk was removed or resolved.
