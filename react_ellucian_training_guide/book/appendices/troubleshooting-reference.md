# Troubleshooting Reference

## Build Fails

Check dependency installation, Node version, package scripts, and syntax errors first.

| Symptom | First Check | Next Action |
| --- | --- | --- |
| Package command is missing | `package.json` scripts | Check the README and run the closest documented validation command |
| Module cannot be resolved | Import path and installed package | Confirm package installation and exact export name |
| Syntax or lint error | First compiler/lint error | Fix the first real error before chasing cascades |
| Build works locally but not elsewhere | Node version and line endings | Confirm `.nvmrc`, `engines`, and generated files |

## Extension Does Not Appear

Confirm the extension was uploaded, enabled, configured, and assigned in the approved Experience environment.

> **Institution-specific input required:** Add local setup screens, support queues, and escalation contacts.

## Page Does Not Open

| Symptom | First Check | Next Action |
| --- | --- | --- |
| Card renders but page fails | Page route and router basename | Confirm `extension.js` page route and router setup |
| Wrong page title | Page control hook | Confirm the page component calls the expected page-title control |
| Blank page | Browser console | Inspect the first runtime exception |

## Data Does Not Load

| Symptom | First Check | Next Action |
| --- | --- | --- |
| Loading never ends | Provider promise resolution | Confirm success and failure paths both settle state |
| Empty state appears unexpectedly | Provider response and DTO mapper | Confirm test data and field mapping |
| Error message exposes details | Error rendering component | Replace stack traces or raw payloads with user-safe copy |

## Escalation Note

When escalating, include environment, user role, reproduction steps, expected result, actual result, console/network evidence, and what has already been ruled out.
