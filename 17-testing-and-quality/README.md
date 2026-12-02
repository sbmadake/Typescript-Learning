# Testing and Code Quality

Reliable TypeScript projects use type checking, tests, formatting and code review.

Recommended practices:
- Run `npm run check` before committing.
- Keep functions small and focused.
- Validate external input at runtime.
- Test success paths, edge cases and failure paths.
- Use meaningful names and avoid unnecessary type assertions.

A simple assertion-based test is shown below. In larger projects, use a test runner such as Vitest or Jest and follow its current setup instructions.

## Practical examples

Run examples from the repository root with:

```bash
npx tsx 17-testing-and-quality/examples/FILENAME.ts
```

Replace `FILENAME.ts` with the example file you want to run.
