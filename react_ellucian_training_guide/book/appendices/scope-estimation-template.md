# Scope Estimation Template

Use this template after the project intake and before implementation. Estimate complexity and confidence separately. A large feature with high confidence is different from a small feature with low confidence.

| Feature | Priority | Complexity | Confidence | Dependencies | Notes |
| --- | --- | --- | --- | --- | --- |
| | Required | Medium | Medium | | |

## Priority Values

- Required: needed for the first release to solve the stated problem.
- Deferrable: valuable, but not required for release one.
- Nice-to-have: useful only after required and deferrable work is stable.
- Out of scope: intentionally excluded from the current effort.

## Complexity Values

- Small: clear pattern, limited files, low integration risk.
- Medium: multiple files or moderate integration uncertainty.
- Large: cross-cutting behavior, new provider contract, security review, or significant unknowns.

## Confidence Values

- High: pattern, owner, data, and validation path are known.
- Medium: one or two assumptions still need confirmation.
- Low: meaningful discovery or a technical spike is required.
