# 2. Development Environment

## Purpose

A reliable development environment lowers the cost of every later lesson. React and Ellucian Experience work depends on Node.js, npm, Git, browser developer tools, editor support, and local configuration discipline. The goal is not to install every possible tool. The goal is to make the local machine predictable enough that build failures point to real project problems instead of hidden workstation drift.

## Learning Objectives

After this chapter, the learner should be able to:

- Check the Node.js and npm versions expected by a repository.
- Explain why environment variables must not be committed.
- Run the basic install, lint, build, and documentation validation commands.
- Use browser and React developer tools during local debugging.
- Record setup issues in a way another developer can act on.

## Node.js and npm

Start by reading the repository instead of guessing. In this project, `package.json` declares an engine requirement of `>=20.18.1`, while the generated scaffold README previously referenced Node 24.13.0. That conflict must be resolved before this guide is complete. Until then, contributors should record the Node version they used when validating a build.

Use these commands to inspect the local environment:

```powershell
node --version
npm --version
npm run
```

The `npm run` command is useful because it lists the scripts the repository actually supports. This matters in Experience repositories where generated scaffolds, institutional wrappers, and project helper scripts can differ from project to project.

## Git and Editor Setup

Git should be configured with the developer's institutional identity, a sensible default branch strategy, and line-ending behavior that matches team policy. Do not use broad cleanup commands to hide line-ending churn. If a repository shows unexpected mass changes, prove whether the diff is real before cleaning it up.

The recommended editor should support JavaScript, TypeScript, JSX, ESLint, formatting, Git integration, and Markdown preview. Visual Studio Code is common, but the key requirement is that the developer can read diagnostics and run project scripts without leaving the repository.

## Environment Variables

Experience extensions commonly use `.env` for local build and upload configuration. Secrets, tokens, and tenant-specific values must stay out of source control. This repository includes `sample.env` so contributors can see expected keys without exposing private values.

> **Institution-specific input required:** Document how developers request upload tokens, which tenants are approved for testing, and how secrets should be rotated or revoked.

## Browser Tools

Browser developer tools are part of the development environment. A developer should be comfortable inspecting network requests, reading console errors, checking rendered accessibility labels, and confirming responsive behavior. React Developer Tools can help inspect component props and state during local debugging.

For Experience work, local testing may also involve live reload against an approved tenant. Because that uses a real Experience environment, the local process must be documented by the institution rather than assumed from a scaffold.

## Setup Verification Checklist

- Confirm Node and npm versions.
- Run `npm install` when dependencies are not present.
- Run `npm run docs:validate`.
- Run `npm run examples:validate`.
- Run `npm run lint`.
- Run `npm run build-dev`.
- Record any missing dependency, token, tenant, or local policy issue in `PROJECT_STATUS.md`.

## Common Mistakes

One common mistake is copying setup steps from another Experience repository without checking this repository's scripts. Another is committing `.env` values or pasting a token into documentation. A third is treating a local build as proof that deployment and registration steps are known. Build success proves the bundle compiled; it does not prove institutional release readiness.

## Exercise

Run the setup verification checklist. If dependencies are missing, record that fact and identify the next command needed. If a command fails, capture the command, the failure summary, and the likely owner of the fix.

## Review Questions

1. Why should you inspect `package.json` before running project commands?
2. What is the difference between a local build and a deployment-ready release?
3. Which setup details are institution-specific?
4. What should never be committed to source control?
