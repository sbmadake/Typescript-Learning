# Getting Started with TypeScript

TypeScript is a strongly typed programming language built on JavaScript. It adds a static type system and compiles to JavaScript, which can run in browsers, Node.js, and other JavaScript environments.

## Why TypeScript?
- Detects many mistakes during development.
- Improves editor autocomplete and refactoring.
- Makes data contracts clearer.
- Supports gradual adoption: JavaScript can be migrated file by file.

## TypeScript workflow
1. Write source code in a `.ts` file.
2. The TypeScript compiler (`tsc`) checks types.
3. The compiler emits JavaScript.
4. Run the emitted JavaScript with Node.js or a browser.

TypeScript types are primarily a development-time checking system. They do not automatically validate untrusted JSON at runtime.

## Practical examples

Run examples from the repository root with:

```bash
npx tsx 01-getting-started/examples/FILENAME.ts
```

Replace `FILENAME.ts` with the example file you want to run.
