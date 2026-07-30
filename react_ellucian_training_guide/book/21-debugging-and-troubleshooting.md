# 21. Debugging and Troubleshooting

## Purpose

Teach a repeatable debugging workflow for React, Experience, build, and API issues.

## Learning Objectives

- Reproduce issues with the smallest useful case.
- Separate UI, data, build, configuration, and platform problems.
- Use logs and browser tools effectively.
- Write actionable troubleshooting notes.

## Planned Sections

- Reproduction.
- Console and network inspection.
- React component inspection.
- Build failures.
- API failures.
- Experience configuration issues.
- Escalation notes.

## Debugging Mindset

Debugging is controlled narrowing. Resist the urge to change three things at once. A good debugging session turns a vague symptom into a specific failing condition with evidence.

Useful questions:

- What changed?
- Who is affected?
- Can the issue be reproduced?
- Does the failure happen in the card, the page, the provider, the browser, the build, or the platform configuration?
- What is the smallest case that still fails?

Write down what you tested. Future you, support staff, and reviewers all benefit from a short trail of evidence.

## Reproduce First

Before editing code, reproduce the issue.

Capture:

- Environment or tenant.
- Browser and version.
- User role or test identity.
- Route or card location.
- Exact steps.
- Expected behavior.
- Actual behavior.
- Console errors.
- Network request status and response shape.

If the issue cannot be reproduced, treat that as a finding. Add logging, ask for a screenshot, or request exact steps rather than guessing.

## Classify The Failure

Most Experience issues fall into a small number of buckets.

| Symptom | Likely Area | First Check |
| --- | --- | --- |
| Blank card | Runtime exception or registration issue | Browser console and extension/card registration |
| Page does not open | Route or page registration | `extension.js`, router basename, page route |
| Data never loads | Provider, token, or network issue | Network tab, provider logs, API response |
| User sees wrong data | Mapping, identity, authorization, or tenant issue | DTO mapper and provider query inputs |
| Build fails | Dependency, syntax, or lint issue | First compiler error, package versions |
| Works locally but not in Experience | Platform context or environment config | Extension config and tenant-specific settings |

Classification keeps the team from debugging the wrong layer.

## Browser Tools

Use the browser developer tools deliberately.

Console:

- Look for the first error, not the longest cascade.
- Expand stack traces.
- Check whether warnings point to missing props, invalid DOM attributes, or hook misuse.

Network:

- Confirm the request URL.
- Confirm method, status, and timing.
- Inspect request payload and response shape.
- Check whether the response is an application error inside a `200` response.

Application/storage:

- Confirm local configuration only when the app intentionally uses it.
- Do not store or inspect secrets casually.
- Clear local storage only when it is part of the reproduction plan.

## React Troubleshooting

Common React problems:

- State is duplicated instead of derived.
- Effects run too often because dependencies are unstable.
- Effects do not run because dependencies are missing.
- A component renders before async data exists.
- A list uses unstable keys.
- A handler closes over stale state.

When debugging React, add temporary logs at state boundaries rather than throughout the render body. Remove debugging logs before review unless they are intentionally part of operational logging.

## Provider And API Troubleshooting

Separate the UI contract from the provider contract.

Check these in order:

1. Does the UI call the expected provider function?
2. Does the provider receive the expected input?
3. Does the provider call the expected route or client?
4. Does the response match the expected schema?
5. Does the adapter map the response into the DTO the UI expects?
6. Does the UI handle the DTO state correctly?

If a provider response changed, fix the adapter or schema boundary. Do not scatter raw provider fields through components.

## Build Failures

Build failures can be noisy. Start with the first actual error.

Common categories:

- Missing package or wrong package version.
- Import path typo.
- Unsupported syntax for the configured toolchain.
- TypeScript mismatch.
- Lint rule violation.
- Case-sensitive path mismatch that works on Windows but fails elsewhere.

After fixing a build error, rerun the smallest relevant validation first. Then run the broader build before handing off.

## Experience Configuration Issues

Some failures are caused by registration or platform configuration rather than component code.

Check:

- `extension.js` card and page names.
- Source paths.
- Route definitions.
- Page basename handling.
- Extension deployment target.
- Tenant-specific config.
- Required environment values.
- User role and visibility configuration.

Keep local assumptions out of user-facing guidance. End users should not need repository paths or developer scripts to understand a card or page.

## Troubleshooting Note Template

Use this format when handing off an unresolved issue:

| Field | Notes |
| --- | --- |
| Summary | One sentence describing the symptom |
| Impact | Who is affected and how |
| Environment | Tenant, browser, user role, build version |
| Steps | Numbered reproduction steps |
| Expected | What should happen |
| Actual | What happened |
| Evidence | Screenshots, console, network status, logs |
| Ruled out | Things already checked |
| Suspected area | UI, provider, API, config, platform, data |
| Next action | Specific owner and next test |

## Exercise

Take a fictional bug report: "The training page opens, but no chapters appear." Write:

- Three reproduction questions.
- Three possible failure buckets.
- The first two files or tools you would inspect.
- The evidence you would attach to the troubleshooting note.

## Review Questions

1. Why is reproduction more valuable than guessing?
2. What is the difference between a UI mapping bug and a provider response bug?
3. Why should provider details stay behind adapters?
4. What belongs in an escalation note?
