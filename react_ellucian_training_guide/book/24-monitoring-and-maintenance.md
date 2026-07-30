# 24. Monitoring and Maintenance

## Purpose

Teach how to keep an Experience application healthy after release.

## Learning Objectives

- Define application ownership.
- Identify monitoring and logging needs.
- Plan support intake and triage.
- Schedule dependency and documentation reviews.

> **Institution-specific input required:** Document monitoring tools, support queue ownership, and service-level expectations.

## Maintenance Is Product Work

An Experience extension needs ownership after launch. Without ownership, small issues become institutional memory instead of documented work.

Maintenance includes:

- Monitoring whether the application is healthy.
- Responding to support issues.
- Reviewing dependencies and platform compatibility.
- Updating documentation.
- Retiring or replacing features that no longer serve users.

The goal is not to watch everything constantly. The goal is to know who responds when something changes.

## Ownership Model

Every application should have named owners.

| Role | Responsibility |
| --- | --- |
| Product owner | Decides priorities, user impact, and acceptance |
| Technical owner | Maintains code, dependencies, and deployment path |
| Data owner | Confirms data meaning, access rules, and source behavior |
| Support owner | Triage user issues and route incidents |
| Security/privacy contact | Reviews sensitive data and access concerns |
| Accessibility contact | Reviews user-facing accessibility concerns |

One person may fill more than one role, but the roles should still be explicit.

## Monitoring Signals

Monitoring should focus on signals that indicate user impact.

Useful signals:

- Card or page load failures.
- Provider/API error rate.
- Slow response time.
- Authentication or authorization failures.
- Empty results where data is expected.
- Build or deployment failures.
- User support tickets.
- Browser console errors reported during smoke testing.

The exact tools are institution-specific. The habit is portable: define the signal, owner, threshold, and response.

## Logging Guidance

Logs should help troubleshoot without exposing sensitive information.

Good logs:

- Name the failing operation.
- Include correlation or request identifiers when available.
- Include safe status codes or error categories.
- Avoid personally identifiable information unless explicitly approved and protected.
- Avoid tokens, secrets, full payloads, and unnecessary student or employee data.

Browser logs are visible to users. Treat them as public.

## Support Triage

Support intake should classify issues quickly.

| Question | Why It Matters |
| --- | --- |
| Who is affected? | Determines severity and role-specific access concerns |
| What changed recently? | Points to releases, configuration, or data changes |
| Can it be reproduced? | Separates intermittent from deterministic failures |
| Is data wrong or missing? | May require data-owner review |
| Is access wrong? | May require security or role configuration review |
| Is the workaround clear? | Reduces user impact while the fix is prepared |

Write the result into the support ticket or troubleshooting note.

## Dependency Reviews

Schedule dependency reviews rather than waiting for emergency upgrades.

Review:

- React and build tooling compatibility.
- Ellucian SDK and PATH Design System package versions.
- Security advisories.
- Deprecated APIs.
- Test and lint tool versions.
- Documentation that references version-sensitive behavior.

Run the repository's existing validation commands after dependency changes. For Experience dependency changes, also perform a card/page smoke test in the target runtime.

## Documentation Reviews

Documentation drifts unless it has an owner.

Review:

- README setup steps.
- Manual chapters.
- Appendices and templates.
- Deployment and rollback notes.
- Support contacts.
- Known issues.
- Institution-specific placeholders.

For this repository, regenerate the page content after changing `book/*.md` so the in-app reader matches the source manual.

## Maintenance Cadence

A simple cadence is enough for many small applications.

| Cadence | Activity |
| --- | --- |
| Each release | Validate build, docs, smoke tests, release notes |
| Monthly | Review support tickets and recurring issues |
| Quarterly | Review dependencies, owners, and documentation |
| Annually | Reconfirm product fit, data ownership, and retirement plan |

## Retirement Planning

Some applications should eventually be retired.

Consider retirement when:

- The institutional process changed.
- The upstream platform now provides the feature.
- The data source is no longer reliable.
- The support cost exceeds the value.
- Ownership no longer exists.

Retirement should include communication, data handling, and removal from Experience.

## Exercise

Create an ownership and maintenance record for one Experience extension. Include:

- Product owner.
- Technical owner.
- Data owner.
- Support queue or contact.
- Monitoring signals.
- Review cadence.
- Known risks.

## Review Questions

1. Why is ownership part of production readiness?
2. What makes a log message useful and safe?
3. Why should dependency reviews be scheduled?
4. When should an application be retired instead of maintained?
