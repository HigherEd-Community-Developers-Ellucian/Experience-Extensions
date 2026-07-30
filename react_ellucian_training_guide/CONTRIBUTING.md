# Contributing

## Working Method

Use small, reviewable changes. Update `PROJECT_STATUS.md` and `TASKS.md` at the end of every work session so the next contributor can continue without chat history.

## Before Drafting

Read the relevant chapter file, companion examples, and project status. For Ellucian Experience, PATH, React, TypeScript, or Material UI specifics, verify current official documentation before making a final claim.

## Validation

Run the smallest useful validation for the files you touched:

```powershell
npm run docs:validate
npm run examples:validate
npm run lint
npm run build-dev
```

If a command cannot be run, record the reason in `PROJECT_STATUS.md`.

## Pull Request Checklist

- Chapter text is substantial instructional prose, not a shallow outline.
- Code samples are in `examples/` when practical.
- Institution-specific placeholders are visible.
- Liability, warranty, license, and AI assistance notices remain intact.
- No secrets, tenant details, confidential institutional procedures, regulated data, or credentials are added.
- Local links pass validation.
- Status and task files are updated.
