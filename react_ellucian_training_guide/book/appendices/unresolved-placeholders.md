# Unresolved Placeholders

This appendix records inputs that must come from the institution before the manual can be treated as fully localized. These are not implementation failures. They are governance, ownership, tenant, API, and support details that cannot be invented safely.

| Area | Needed Input | Current Status | Owner |
| --- | --- | --- | --- |
| Title page | Institution name, owning team, document owner, review cadence, distribution audience | Needed | Institution training owner |
| Experience setup | Approved tenants, card management process, role assignment, upload process | Needed | Experience administrator |
| Extension token handling | Request, renewal, storage, rotation, and revocation process | Needed | Platform/security owner |
| Data/API catalog | Approved APIs, Data Connect pipelines, API Designer routes, Schema Designer schemas | Needed | API/platform owner |
| Security and privacy | Identity provider, scopes, token lifetime, audit, incident response | Needed | Security/privacy reviewer |
| Deployment | Approval path, release communication, rollback process, production validation owner | Needed | Release owner |
| Support | Monitoring tools, support queue, escalation contacts, service expectations | Needed | Support owner |
| Publisher value | Final publisher value for `extension.js` | Needed | Institution extension owner |

## How To Close A Placeholder

1. Confirm the answer with the institutional owner.
2. Update the relevant chapter or appendix.
3. Regenerate the Experience page content.
4. Run documentation validation.
5. Record the change in project status.

## Accepted Generic Guidance

Some sections may intentionally remain generic if the institution wants the manual to teach a pattern rather than document a local procedure. When that happens, mark the item as accepted generic guidance and name the approver.
