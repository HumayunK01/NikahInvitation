# Adaptive Skill Orchestration

## Core Principle
> **"Skills are cooperative specialists, not a mandatory checklist."**

The orchestration system behaves like a senior engineering lead selecting the right specialists for the problem, not a rigid assembly line or a fixed multi-phase pipeline. Never optimize for maximum skill activation; optimize for the **smallest correct workflow that satisfies the requirements safely**.

---

## The Adaptive Execution Lifecycle

```
REQUEST
  ↓
UNDERSTAND (ground reality in active codebase, tools, dependencies)
  ↓
RISK & DOMAIN ASSESSMENT (evaluate affected layers and failure impact)
  ↓
SELECT RELEVANT SKILL(S) (activate only specialists for touched domains)
  ↓
IMPLEMENT MINIMAL CORRECT CHANGE (Ponytail ladder: simplest correct solution)
  ↓
VERIFY (risk-scaled Definition of Done: typecheck, tests, schema checks)
  ↓
TARGETED REVIEW IF WARRANTED (focused audit on touched boundaries)
  ↓
STOP (requirements met, verification clean: do not invent extra work)
```

---

## Core Routing Examples

Choose the workflow depth matching the task's affected domain and blast radius:

| Task Type | Workflow | Engaged Specialists |
| :--- | :--- | :--- |
| **Simple Typo / Text / Config** | `Understand → Edit → Verify → STOP` | Lightweight inline fix, `stop-slop` if prose |
| **Backend API Endpoint** | `Understand → Implement → Test → Verify → STOP` | `senior-backend`, `api-security-best-practices` (if auth/boundary touched) |
| **Authentication / Session Change** | `Understand → Threat Model → Implement → Security Test → Verify → STOP` | `senior-backend`, `api-security-best-practices`, `security-audit` |
| **Database Schema / Migration** | `Understand → Design Constraints → Validate Migration → Test → Verify → STOP` | `senior-backend`, `supabase-postgres-best-practices` |
| **Frontend Visual / Component** | `Understand → Style / Layout → Visual & Accessibility Check → Verify → STOP` | `senior-frontend`, `frontend-design` / `ui-ux-pro-max` / `impeccable` |
| **Cross-Layer Feature** | `Understand → Contract Verification → Fullstack Implementation → Integration Tests → Verify → STOP` | `understand-domain`, `senior-fullstack`, relevant domain specialists |

---

## Domain Specialist Directory

All referenced skills reside in `.agents/skills/` and are engaged only when their specific domain is involved:

| Domain | When to Engage | Relevant Specialist Skills |
| :--- | :--- | :--- |
| **Codebase Understanding** | Navigating unfamiliar code, tracing caller flows, exploring dependencies | `understand`, `understand-explain`, `understand-domain`, `understand-chat` |
| **Minimalist Scope & YAGNI** | Any coding task requiring solution design, cutting bloat, or preventing over-engineering | `ponytail`, `ponytail-review`, `ponytail-audit`, `ponytail-debt`, `ponytail-gain` |
| **Backend Architecture & APIs** | Server architecture, API endpoints, business logic, concurrency, reliability, health | `senior-backend` |
| **Fullstack Contracts** | Cross-layer data flow, client-server contract synchronization, state hydration | `senior-fullstack` |
| **Frontend Architecture & UI** | User-facing visual layout, design systems, component state, responsive UI | `senior-frontend`, `frontend-design`, `ui-ux-pro-max`, `taste` |
| **Motion & Micro-Interactions** | Gestures, tactile feedback, spring animations, transitions, layout animation | `emil-design-eng`, `apple-design`, `animation-vocabulary`, `improve-animations` |
| **UI Polishing & Spacing** | Visual rhythm, optical alignment, spacing tokens, visual hierarchy | `impeccable` |
| **React & Next.js Architecture** | React component structure, hydration, SSR/SSG, Next.js App Router | `react-best-practices` |
| **Database & PostgreSQL** | Schema changes, migrations, query optimization, indexing, row locking, RLS | `supabase-postgres-best-practices` |
| **Security & Vulnerabilities** | Input boundaries, authentication, authorization, secret handling, security audits | `api-security-best-practices`, `security-audit`, `vulnerability-scanner` |
| **Performance Optimization** | Evidence-based bottleneck analysis, query plans, bundle size, Core Web Vitals | `web-performance-optimization` |
| **Code Review & Quality** | Prioritized code review (correctness, security, concurrency, failure modes) | `code-reviewer`, `stop-slop` |

---

## Definition of Done (Risk-Scaled Verification)

An implementation is never complete merely because code was written. Verification depth must scale with risk:

1. **Trivial / Cosmetic Changes**: Syntax check, build check, or targeted test pass.
2. **Business Logic & Invariants**: Unit or integration tests asserting invariant preservation, boundary cases, and state transitions.
3. **Concurrent or Stateful Workflows**: Concurrency race condition tests, row locking assertions, and transaction atomicity checks.
4. **Security & Authorization Boundaries**: Role rejection tests (403), unauthenticated rejection (401), and IDOR/ownership assertions.
5. **Schema & Migration Workflows**: Schema syntax validation (`prisma validate` / SQL migration check) and zero-unintended-data-loss validation.

---

## Failure-Mode Thinking

For non-trivial systems, always ask before declaring done:
- *What happens when the database or external dependency is unreachable?*
- *What happens if the client retries or duplicates this request?*
- *What happens if two concurrent requests access this row at the exact same millisecond?*
- *What happens if a token is replayed or revoked?*
- *What happens if the server receives SIGTERM mid-request?*

---

## Explicit Stop Condition

Once:
1. The requested requirements are fully implemented.
2. The implementation conforms to the minimal correct architecture.
3. The risk-appropriate verification suite passes cleanly.
4. No material unresolved defect or regression remains.

**STOP.** Do not invent speculative requirements, unrequested refactors, unnecessary abstractions, or redundant test suites. Declare completion and provide clear factual verification results.
