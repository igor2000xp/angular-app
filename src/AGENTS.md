# AGENTS.md

## Project Overview
- This repo is an Angular web application built with Angular 17, RxJS, and Tailwind CSS.
- Follow domain-driven design in all new module additions.

## Angular Coding Rules
### Do
- Use standalone Angular components and feature modules.
- Implement RxJS operators with strong type safety; avoid 'any'.
- Write unit tests for all new services and components using Jest.
- Use SCAM (Single Component Angular Module) for reusable UI pieces.
- Document public interfaces with JSDoc.
- Prefer dependency injection for side effects and service composition.

### Don’t
- Don’t use 'as' type assertions; prefer type guards.
- Don’t mix template-driven and reactive forms in the same module.
- Don’t commit code without passing ESLint and Prettier checks.
- Don’t use 'ngOnInit' for data fetching—prefer resolver patterns.

## Commands & Structure
- To start dev server: `pnpm start`
- Run tests: `pnpm test`
- Linting: `pnpm lint`
- Main files: `/src/app`, `/src/environments`, `/src/styles`, `/src/assets`
- Feature modules are in `/src/app/modules/[feature]`

## AI Agent Best Practices
- Follow folder conventions when adding new files.
- Always write tests and update related documentation before submitting PR.
- For UI changes, ensure dark mode compatibility and update `theme.ts`.
- Request feedback from agents for architectural changes in `architecture.md`.

## Permissions & Safety
- Never install new npm packages without team approval.
- Don’t use experimental Angular features unless explicitly allowed in `architecture.md`.
