# Utility and Advanced Types

Built-in utility types transform existing types:
- `Partial<T>`: all properties optional.
- `Required<T>`: all properties required.
- `Readonly<T>`: all properties readonly.
- `Pick<T, K>` and `Omit<T, K>`: select or remove properties.
- `Record<K, T>`: map keys to a value type.
- `ReturnType<T>` and `Parameters<T>`: derive function types.

Advanced topics include mapped types, conditional types, template literal types and `keyof`.

## Practical examples

Run examples from the repository root with:

```bash
npx tsx 12-utility-and-advanced-types/examples/FILENAME.ts
```

Replace `FILENAME.ts` with the example file you want to run.
