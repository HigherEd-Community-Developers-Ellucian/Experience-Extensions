# 1. How to Use This Guide

## Purpose

This manual is a working path for developers who need to build React applications and Ellucian Experience extensions with confidence. It is not meant to be read once and filed away. A learner should read a chapter, run the matching example, complete the exercise, and use the review questions to check whether the concepts are ready for project work.

The guide is written for mixed experience levels. A developer who already knows React can move quickly through the foundations and spend more time on Experience-specific patterns, institutional APIs, scoping, deployment, and supportability. A developer who is newer to React should work through the early chapters slowly and practice the exercises before moving into the capstone.

## Learning Objectives

After this chapter, the learner should be able to:

- Explain how the training manual, examples, appendices, and Experience page fit together.
- Choose a realistic study pace.
- Distinguish complete guidance from institution-specific placeholders.
- Use exercises and review questions as evidence of readiness.

## How the Materials Fit Together

The `book/` directory contains the Markdown source chapters. Those files are the source of truth for generated documents and long-form maintenance. The Experience card is intentionally small: it is only an index that helps a user find and open the manual from the dashboard. The Experience page is the main reading surface.

The `examples/` directory contains companion code. Substantial code samples should live there instead of only inside the manual because examples are easier to validate when they are actual files. A chapter may quote a small code block for teaching, but larger examples should point back to a runnable or checkable file.

The appendices contain reusable templates and checklists. These are meant to be copied into project work: intake notes, risk registers, pull request descriptions, test plans, deployment checklists, and ownership records.

## Suggested Pace

For a new developer, a four-week path is realistic. In week one, focus on environment setup, JavaScript, TypeScript, and React fundamentals. In week two, study hooks, component design, state, routing, and APIs. In week three, move into design systems, Ellucian Experience concepts, testing, and debugging. In week four, practice scoping, production readiness, deployment documentation, and the capstone.

Mentors can compress or stretch this sequence. The important rule is that each learning block should produce evidence: a completed exercise, a reviewed code sample, a written project intake, or a working capstone increment.

## Complete Versus Placeholder Content

Some topics are stable enough to describe directly, such as the difference between props and state or the purpose of a project intake template. Other topics are version-sensitive or institution-specific. Ellucian Experience configuration, authentication behavior, deployment approvals, and local API access must be verified before they are treated as final guidance.

When the manual needs local input, it uses this marker:

> **Institution-specific input required:** Document the local process here.

Do not remove that marker by guessing. Replace it only with verified local procedure, a source link, and an owner.

## Exercise

Open `PROJECT_STATUS.md`, `TASKS.md`, and the chapter list in `book/`. Identify three topics you already know well and three topics that need mentor support. Add those notes to your personal onboarding plan.

## Review Questions

1. Which directory is the system of record for the manual?
2. Why should large code examples live in `examples/`?
3. What should you do when a chapter contains an institution-specific placeholder?
4. Why is the Experience card only an index?

## References

- `PROJECT_STATUS.md`
- `TASKS.md`
- `STYLE_GUIDE.md`
