# Code Quality, Architecture & Performance Standards

## Core Principle
Deliver production-grade, maintainable, and robust code within the requested scope. Avoid superficial prototypes, speculative boilerplate, and deceptive placeholder implementations.

## 1. Zero Deceptive Placeholders & Realistic Scope
- **Scoped Completeness**: Within the requested scope, deliver functional implementation rather than fake placeholders or synthetic success. Do not expand scope merely to eliminate unrelated future work.
- **No Incomplete Stubs**: Never leave deceptive placeholders like `// TODO: implement later`, `/* logic goes here */`, or empty function bodies for logic requested by the user.
- **Assets & Media**: When visual demonstrations or mock data are required, provide clean, working implementations rather than broken links or dummy strings.

## 2. Clean Architecture & Code Organization
- **Single Responsibility Principle**: Keep components, modules, and handlers focused on a single well-defined responsibility.
- **Strict Typing**: Use strict typing and typed contracts wherever applicable. Avoid loose types like `any` or ambiguous dictionaries when precise types can be inferred or declared.
- **Maintain Documentation Integrity**: Preserve existing code comments, docstrings, and architectural conventions.
- **Modular File Structure**: Group logically related concerns together. Avoid sprawling monolithic files without introducing speculative micro-files.

## 3. Evidence-Driven Performance & Preventing Premature Optimization
- **Core Performance Principles**:
  - Eliminate request waterfalls with parallel data fetching or server prefetching where applicable.
  - Optimize layout shifts and prevent unnecessary component re-renders.
  - Prevent N+1 queries by leveraging batching, eager joins, or dataloaders.
  - Index frequently filtered and joined columns in databases.
  - Keep payload sizes lean by returning only requested fields and paginating unbounded lists.
- **Premature Optimization Guard**:
  - Do not introduce optimization complexity without evidence of a meaningful performance problem, a measurable requirement, or a clear architectural need.
  - Avoid blindly adding `useMemo`, `useCallback`, `React.memo`, caching layers, premature abstractions, complex state management, or unnecessary code splitting unless justified by profiling, measurement, or specific architectural requirements.

## 4. Human-Quality Code (Anti-Slop)
- Avoid generic, repetitive AI-style boilerplate, unnecessary wrapper functions, and synthetic comment fluff.
- Write concise, readable, self-explanatory code with clean naming conventions.
- Follow the guidelines in `.agents/skills/stop-slop` and `.agents/skills/code-reviewer`.
