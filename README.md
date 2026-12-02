# Complete TypeScript Learning Repository

A step-by-step, beginner-to-advanced TypeScript learning path with theory, runnable examples, expected outputs, exercises, separate solutions, Node.js integration, React + TypeScript examples, and mini-projects.

## Learning outcomes

By completing this repository, learners should be able to:
- Explain TypeScript and how it relates to JavaScript.
- Configure a TypeScript project and compile `.ts` files.
- Use primitive, special, union, literal, object, array, tuple, and function types.
- Design applications with interfaces, type aliases, classes, inheritance, abstraction, and polymorphism.
- Apply generics, narrowing, type guards, utility types, modules, and error handling.
- Work with asynchronous code and typed API responses.
- Build a small Node.js API and understand React component typing.
- Complete practical assignments and portfolio projects.

## Prerequisites

- Basic computer usage and command-line familiarity.
- Basic JavaScript knowledge is helpful, but the early modules recap relevant JavaScript concepts.
- Install Node.js (LTS) and Visual Studio Code.

## Setup

```bash
node --version
npm --version
```

Install TypeScript tools:

```bash
npm install
```

Compile the examples:

```bash
npm run build
```

Run a single TypeScript file without compiling first:

```bash
npx tsx 01-getting-started/examples/hello.ts
```

Run the example output:

```bash
node dist/01-getting-started/examples/hello.js
```

## Recommended study sequence

| Phase | Modules | Suggested time |
|---|---|---:|
| Foundations | 01–04 | 2–3 days |
| Core language | 05–09 | 3–4 days |
| OOP and advanced types | 10–14 | 4–5 days |
| Application development | 15–17 | 3–4 days |
| Projects and revision | 18–20 | 3–4 days |

Suggested total: 15–20 days, depending on learner experience and lab time.

## Repository map

| Folder | Contents |
|---|---|
| `01-getting-started` | TypeScript overview, setup, compile/run |
| `02-basic-types` | Primitive, special, inference, assertions |
| `03-operators-and-control-flow` | Operators, conditions, loops |
| `04-functions` | Parameters, return types, overloads |
| `05-arrays-tuples-enums` | Arrays, tuples, enums |
| `06-objects-and-type-aliases` | Object types, optional and readonly properties |
| `07-interfaces` | Interfaces, extension, implementation |
| `08-unions-intersections-narrowing` | Union, intersection, narrowing, guards |
| `09-classes-and-oop` | Encapsulation, inheritance, abstraction, polymorphism |
| `10-generics` | Generic functions, interfaces, classes, constraints |
| `11-modules-and-project-structure` | Imports, exports, project organisation |
| `12-utility-and-advanced-types` | Utility types, mapped and conditional types |
| `13-error-handling` | Exceptions and custom errors |
| `14-async-and-api` | Promise, async/await, fetch |
| `15-typescript-with-nodejs` | Node.js fundamentals and typed service |
| `16-typescript-with-react` | Typed props, state, events and hooks |
| `17-testing-and-quality` | Type checking, linting and unit testing concepts |
| `18-mini-projects` | Banking, employee, inventory and task applications |
| `19-exercises` | Topic-wise practice questions |
| `20-interview-preparation` | Interview questions and revision |

Each module contains a `README.md`, practical examples and an `exercises.md`. Suggested solutions are kept separately under `solutions/`.

## How to study each module

1. Read the theory in the module `README.md`.
2. Type each example yourself rather than only copying it.
3. Run the example and compare the output.
4. Change inputs and deliberately introduce type errors.
5. Complete `exercises.md` without looking at solutions.
6. Review the matching solution in `19-exercises/solutions/`.
7. Commit your progress to your own GitHub repository.

## Upload this project to GitHub

Create a new **Public** or **Private** repository on GitHub. Do not initialise it with another README if you are uploading this complete folder.

```bash
cd typescript-complete-learning
git init
git add .
git commit -m "Add complete TypeScript learning course"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/typescript-complete-learning.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Important notes

- The repository uses strict TypeScript settings.
- Core examples are designed to compile with the included configuration.
- Node.js and React sections are teaching examples; the React section includes setup guidance rather than a pre-generated full React application.
- Some examples use browser APIs or Node.js APIs and are intended to run in their stated environment.
- Never commit passwords, API keys, private certificates, or production credentials.

## Suggested contribution workflow

Create a branch for each learning module, add notes and exercises, then open a pull request. Use meaningful commit messages such as `Add examples for TypeScript interfaces`.
