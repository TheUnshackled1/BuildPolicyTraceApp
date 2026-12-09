# Contributing to PolicyTrace (`BuildPolicyTraceApp`)

Thank you for your interest in contributing to **PolicyTrace (`BuildPolicyTraceApp`)**! Please follow these guidelines to keep the codebase clean, consistent, and verifiable.

---

## 📋 Prerequisites

- **Node.js**: `22.x` (see [`.mise.toml`](.mise.toml))
- **pnpm**: `10.34.3` (`corepack enable` or install globally)
- **Git**

---

## 🚀 Local Development Setup

1. **Fork & Clone** the repository:
   ```powershell
   git clone https://github.com/TheUnshackled1/BuildPolicyTraceApp.git
   cd BuildPolicyTraceApp
   ```

2. **Install Dependencies**:
   ```powershell
   pnpm install
   ```

3. **Start the Development Server**:
   ```powershell
   pnpm dev
   ```
   By default, Vite serves the application on `http://localhost:8443` (or `$PORT`).

---

## 🧭 Code Style & Project Conventions

- **TypeScript Strictness**: `tsconfig.json` enforces `"strict": true` and `"noFallthroughCasesInSwitch": true`. Ensure zero TypeScript errors before opening a pull request:
  ```powershell
  pnpm exec tsc --noEmit
  ```
- **Formatting**: Format source files with `oxfmt`:
  ```powershell
  pnpm format
  ```
- **Tailwind CSS v4**: Styling uses `@tailwindcss/vite` imported via `@import 'tailwindcss';` in `src/index.css`. Place any global element defaults inside `@layer base { ... }` so utility classes are never overridden.
- **Component Exports & Strings**:
  - Export React components as `default` exports.
  - Use double quotes for strings containing apostrophes (e.g., `"We're here to help"`).
- **Academic Demonstration Integrity**: Preserve all fictional-data and simulated-role disclaimers (`DISCLAIMER` in `src/logic.ts`) across UI surfaces. Do not introduce real university policies or personal student records into `SEED`.

---

## 🧪 Testing & Verification Checklist

Before submitting a pull request:

1. **Production Build**:
   ```powershell
   pnpm build
   ```
2. **Type Check**:
   ```powershell
   pnpm exec tsc --noEmit
   ```
3. **Programmatic Module Checks**:
   Open **Module Testing** (`#Module%20Testing`) in the running web application and click **Run All Checks** to confirm **7 of 7 checks passed** (`runTests()` in `src/logic.ts`).

---

## 🔀 Pull Request Workflow

1. Create a descriptive feature branch from `main` (e.g., `feat/policy-export-filter` or `fix/conflict-sorting`).
2. Keep commits focused and well-scoped.
3. Reference any related issue or POC requirement in your PR description, and include screenshots for UI changes.
4. Ensure all contributors adhere to our [Code of Conduct](CODE_OF_CONDUCT.md).
