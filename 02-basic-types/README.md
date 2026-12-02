# Basic Types and Type Inference

## Primitive types
- `string`: text values.
- `number`: integer and floating-point numbers.
- `boolean`: true or false.
- `bigint`: very large integers.
- `symbol`: unique identifiers.

## Special types
- `any`: disables much of the type checking; avoid when possible.
- `unknown`: accepts any value, but must be narrowed before use.
- `void`: commonly used for functions that return no useful value.
- `never`: represents values that should not occur, often used for exhaustive checks.
- `null` and `undefined`: absence of a value.

## Inference
TypeScript can infer a type from an initial value. Add explicit annotations where they improve clarity, especially at public API boundaries.

## Practical examples

Run examples from the repository root with:

```bash
npx tsx 02-basic-types/examples/FILENAME.ts
```

Replace `FILENAME.ts` with the example file you want to run.
