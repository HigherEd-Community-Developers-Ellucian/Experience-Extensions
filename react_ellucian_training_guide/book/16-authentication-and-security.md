# 16. Authentication and Security

## Purpose

Authentication and security are not features to bolt on after the interface works. They shape what the application may know, what it may show, what actions it may allow, and how failures should be handled. For Ellucian Experience development, the safest training posture is to teach durable concepts, follow local platform contracts, and mark institution-specific behavior clearly instead of guessing.

This chapter covers authentication, authorization, user context, sensitive data, secrets, client/server boundaries, API security risks, logging, privacy, and when to involve security and data owners.

## Learning Objectives

After this chapter, the learner should be able to:

- Distinguish authentication, authorization, and user context.
- Identify sensitive data and secrets.
- Explain why API keys and service secrets must stay server-side.
- Recognize common API security risks.
- Know when to involve security, privacy, and data owners.
- Record unsupported assumptions visibly.

## Verified Source Snapshot

Verified on July 30, 2026:

- OWASP API Security Top 10 2023 lists API risks including broken object-level authorization, broken authentication, broken object property-level authorization, unrestricted resource consumption, and broken function-level authorization.
- IETF RFC 9700, published January 2025, is the OAuth 2.0 Security Best Current Practice and updates earlier OAuth 2.0 security guidance.
- NIST SP 800-63-4 supersedes SP 800-63-3 and covers identity proofing, authentication, federation, authenticators, enrollment, and related assertions.

These sources provide general security context. They do not define this institution's Experience authentication, authorization, tenant, or deployment process.

## Authentication, Authorization, and User Context

Authentication answers, "Who is this user or client?" Authorization answers, "What is this user or client allowed to do?" User context is the runtime information the application receives about the current user, environment, role, or page.

Do not treat user context as permission by itself. A role or context value in the UI may help tailor the interface, but sensitive decisions must be enforced at the API or platform boundary that owns the data or action.

## Client-Side UI Is Not an Enforcement Boundary

React can hide a button, disable a form, or show a different message. Those choices improve usability, but they do not secure the action. A user can still send network requests outside the UI. The backend, Data Connect pipeline, API Designer route, or provider must enforce authorization.

Use the UI to prevent mistakes. Use the server-side boundary to prevent unauthorized access.

## Secrets and Tokens

Secrets include API keys, client secrets, shared secrets, upload tokens, and service credentials. They must not be committed to source control or bundled into client-side JavaScript. This repository's data contract explicitly says to keep `ethosApiKey` and other secrets server-side.

Environment variables can keep secrets out of source files, but they are not magic. Developers must know where secrets are stored, who can read them, how they rotate, and how they are revoked.

> **Institution-specific input required:** Document local secret storage, token request, token rotation, revocation, audit, and incident-response processes.

## Sensitive Data and Privacy

Institutional applications may handle student, employee, course, financial, or identity data. Collect the minimum data needed for the user job. Do not log sensitive payloads. Do not show data simply because it is available from an API. Confirm data classification and audience before exposing fields in a card or page.

When in doubt, involve the data owner, security team, privacy team, or institutional compliance owner before implementation.

## API Security Risks

OWASP's API security risks are useful review prompts. For Experience development, pay special attention to:

- Object-level authorization: can the user access only records they are allowed to access?
- Authentication: are tokens and sessions validated correctly by the owning service?
- Object property-level authorization: are sensitive fields filtered before reaching the UI?
- Resource consumption: can a user trigger expensive queries or repeated calls?
- Function-level authorization: are administrative actions protected server-side?
- API inventory: are routes, owners, versions, and environments documented?

These risks map directly to project intake. If the team cannot answer who owns the API, who may access each record, and what fields are safe, the project is not ready for build.

## OAuth and Federation

Many modern institutional systems use OAuth, OpenID Connect, SAML, or another federated identity pattern. Do not invent the local pattern. Use the institution's approved identity provider, application registration process, scopes, redirect URI rules, token lifetime rules, and server-side token handling.

RFC 9700 is useful background for OAuth security, but it does not replace local identity architecture.

> **Institution-specific input required:** Document the approved identity provider, application registration process, OAuth/OIDC/SAML pattern, scopes, redirect URI policy, token lifetime policy, and support contacts.

## Logging and Error Handling

Logs should help support the application without exposing sensitive data. Record correlation IDs, operation names, status categories, and safe diagnostic detail. Avoid logging access tokens, secrets, full identity payloads, full student records, or raw provider responses that may contain private data.

User-facing errors should be clear without leaking internals. "You do not have permission to view this record" is safer than exposing route names, table names, or provider stack traces.

## Common Mistakes

Avoid treating a hidden UI control as real authorization. Avoid putting API keys in `.env` if the value will still be bundled into browser code. Avoid logging raw payloads during debugging and forgetting to remove the logs. Avoid assuming a sample repository's auth flow is approved locally. Avoid proceeding when data ownership is unknown.

## Recommended Practices

Start security review during scoping. Keep secrets server-side. Use stable DTOs that expose only fields the UI needs. Enforce authorization at the owning API or provider. Log safely. Document institutional identity and deployment behavior with named owners. Use OWASP, IETF, and NIST references for general review vocabulary, then follow local policy for implementation.

## Hands-On Exercise

Take a proposed card that shows employee training assignments. Identify the data fields, data owner, user roles, API owner, sensitive fields, required authorization checks, safe log fields, and institution-specific questions that must be answered before build.

## Review Questions

1. What is the difference between authentication and authorization?
2. Why is hiding a button not enough to secure an action?
3. Why must API keys and service secrets stay server-side?
4. Which owners should be involved before exposing sensitive institutional data?

## References

- OWASP API Security Top 10 2023, https://owasp.org/API-Security/editions/2023/en/0x11-t10/
- IETF RFC 9700, OAuth 2.0 Security Best Current Practice, https://datatracker.ietf.org/doc/html/rfc9700
- NIST SP 800-63-4 Digital Identity Guidelines, https://pages.nist.gov/800-63-4/sp800-63.html
