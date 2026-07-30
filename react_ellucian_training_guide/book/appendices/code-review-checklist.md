# Code Review Checklist

- The change solves the stated problem.
- The scope is small enough to review.
- Loading, empty, error, and success states are handled where relevant.
- Components are accessible and keyboard usable.
- API calls are isolated from presentation logic.
- Secrets and institution-specific values are not committed.
- Tests or manual validation match the risk of the change.
- Documentation and status files are updated.

## Reviewer Focus Areas

| Area | Questions |
| --- | --- |
| Behavior | Does the implementation match the acceptance criteria? |
| UI | Does the card stay compact and does the page carry deeper content? |
| Data | Are provider details isolated behind adapters or DTO mapping? |
| Security | Are secrets, tokens, and sensitive data protected? |
| Accessibility | Can keyboard and assistive-technology users complete the workflow? |
| Operations | Are validation, rollback, support, and ownership documented? |

## Review Outcome

| Result | Meaning |
| --- | --- |
| Approve | Ready to merge under the team process |
| Request changes | A blocking issue must be fixed |
| Comment | Non-blocking suggestion or question |
| Follow-up | Acceptable for later work with an owner |
