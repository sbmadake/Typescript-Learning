# TypeScript with React

React is a UI library. TypeScript helps describe component props, state, event values and API data.

## Create a React + TypeScript app
Use the current Vite React TypeScript template:

```bash
npm create vite@latest my-react-ts-app -- --template react-ts
cd my-react-ts-app
npm install
npm run dev
```

Example component concepts:
- Type props with an interface or type alias.
- Type event handlers.
- Use `useState<T>()` when inference is insufficient.
- Type API data and component callbacks.
- Avoid `any`; use `unknown` and narrow values.

The following example is a teaching snippet to place in a React project's `src/` folder.

## Practical examples

Run examples from the repository root with:

```bash
npx tsx 16-typescript-with-react/examples/FILENAME.ts
```

Replace `FILENAME.ts` with the example file you want to run.
