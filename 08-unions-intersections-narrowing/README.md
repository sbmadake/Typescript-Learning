# Unions, Intersections and Narrowing

A union (`A | B`) means a value can be one of several types. An intersection (`A & B`) combines requirements from multiple types.

Narrowing uses runtime checks to refine a broad type:
- `typeof`
- `instanceof`
- `in`
- Equality checks
- Discriminated unions
- User-defined type predicates

## Practical examples

Run examples from the repository root with:

```bash
npx tsx 08-unions-intersections-narrowing/examples/FILENAME.ts
```

Replace `FILENAME.ts` with the example file you want to run.
