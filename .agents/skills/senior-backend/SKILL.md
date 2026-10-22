---
name: senior-backend
description: Senior backend engineering specialist for robust, concurrent, observable, and maintainable server-side architectures. Covers domain logic, database transactions, concurrency locking, authentication lifecycles, authorization boundaries, API contracts, health/reliability, and risk-scaled testing.
---

# Senior Backend Specialist

The Senior Backend specialist guides the design, implementation, hardening, and verification of server-side applications. It balances rigor on critical paths (money, auth, concurrency, data mutation) with minimalist simplicity (YAGNI/Ponytail) on straightforward logic.

---

## Core Engineering Domains

### 1. Architecture & Domain Boundaries
- **Layer Separation**: Keep route definitions thin. Controllers validate inputs and marshal responses. Domain services own business rules and state transitions. Database layer manages persistence.
- **Dependency Inversion**: Pass database clients, external services, or configuration into service handlers; do not hardcode environment variables or side-effecting singletons deep inside business logic.
- **Fail-Fast Configuration**: Validate environment variables at process bootstrap using schema parsers; never allow the server to boot with missing secrets or invalid ports.

### 2. Correctness & Concurrency
- **Business Invariants**: Identify rules that must never be violated (e.g. booked spots $\le$ capacity, account balance $\ge 0$, coupon usage $\le$ limit).
- **Race Condition Prevention**:
  - For concurrent mutations on shared rows, serialize access using row-level locking (`SELECT ... FOR UPDATE`) or optimistic concurrency tokens (`version` column).
  - Check counts or conditions *inside* the transaction boundary, never prior to opening the lock.
- **State Machine Transitions**:
  - Explicitly restrict entity state changes (e.g., `PENDING → SUCCESS`, `PENDING → FAILED`, `SUCCESS → REFUNDED`). Reject invalid transitions with conflict errors (HTTP 409).
- **Idempotency & Replays**:
  - Handle retried or duplicate client requests gracefully using idempotency keys or unique constraint lookups rather than failing catastrophically.

### 3. Authentication & Session Lifecycles
- **Token Strategy**:
  - Short-lived access tokens (e.g., 15m) for stateless API authorization.
  - Refresh tokens persisted as salted hashes in the database with expiry, revocation timestamps, and rotation tracking (`replacedBy`).
- **Session Revocation & Rotation**:
  - Rotate refresh tokens upon each use. If an already-used token is presented, trigger replay detection and revoke the entire token lineage.
  - On user suspension or explicit logout, immediately revoke active database sessions.
- **Cookie Security**: Set `httpOnly: true`, `sameSite: 'strict'`, and `secure: true` in production with restricted path scopes.

### 4. Authorization & Ownership (BOLA/IDOR)
- **Server-Side Enforcement**: Never rely on frontend role checks or hidden UI elements. Verify role (`requireRole(['ADMIN'])`) and ownership on every protected route.
- **Resource Ownership Checks**: Derive the target user identity strictly from the authenticated token/session (`req.user.id`). When accessing resources by ID (`/receipt/:id`), verify the resource belongs to the caller unless the caller possesses administrative privileges.

### 5. Database Integrity & Query Performance
- **Database-Level Invariants**: Protect constraints at the database level (unique keys, foreign keys with explicit cascade/restrict rules, check constraints) rather than trusting application code alone.
- **Evidence-Based Indexing**:
  - Index foreign keys and columns frequently used in `WHERE`, `ORDER BY`, or `JOIN` clauses.
  - Do not create indexes on every column; every index slows down writes.
- **Bounded Queries & Pagination**:
  - Never run unbounded `findMany()` / `SELECT *`. Enforce maximum limits (`take: 100`) and standard pagination (`?page=1&limit=20`).
- **N+1 Prevention**: Eagerly include or join related entities in single queries rather than querying inside loops.

### 6. API Contracts & Consistency
- **Validation**: Enforce strict schema validation on `params`, `query`, and `body` at the ingress boundary. Discard or reject unexpected fields.
- **Unified Envelopes**:
  - Success: `{ success: true, data: T, meta?: { page, limit, total, totalPages } }`.
  - Error: `{ success: false, error: { code, message, requestId?, details? } }`.
- **Sensitive Field Protection**: Never return raw database models containing internal secrets (`passwordHash`, private keys, third-party credentials).

### 7. Reliability & Health Probes
- **Liveness vs. Readiness**:
  - `GET /health/live`: Tests if the event loop / process is alive. Must NOT query the database or external services.
  - `GET /health/ready`: Tests if the application can serve production traffic by verifying external dependencies (e.g. `SELECT 1` on database). Returns HTTP 200 when ready, 503 when disconnected.
- **Graceful Shutdown**:
  - On `SIGTERM` or `SIGINT`, stop accepting new connections (`server.close()`), close idle keep-alive sockets, drain active in-flight requests, disconnect database connection pools, and exit cleanly with code 0.
  - Include an unreferenced fallback timeout (e.g. 10s) to prevent stalled connections from hanging the process indefinitely.

### 8. Observability
- **Request Correlation**: Read or generate unique `X-Request-Id` headers. Attach the correlation ID to `req`, forward it on response headers, include it in error envelopes, and bind it to logs.
- **Structured JSON Logging**: Emit machine-parseable JSON logs (`timestamp`, `level`, `message`, `durationMs`, `statusCode`, `requestId`).
- **PII & Credential Scrubbing**: Automatically scrub sensitive attributes (`password`, `token`, `secret`, `authorization`, `cookie`, `card`, `cvv`) before outputting logs.

---

## Risk-Based Testing Matrix

Do NOT demand exhaustive tests for every tiny change. Scale tests with risk:

| Change Risk Level | When it Applies | Mandatory Verification |
| :--- | :--- | :--- |
| **Low / Trivial** | Typo, string tweak, simple config value | Syntax check, typecheck, or build verification. |
| **Medium / Endpoint** | New read route, filter addition, non-critical CRUD | Unit/integration test for input validation and expected HTTP status code. |
| **High / Stateful** | Payments, bookings, state transitions, auth | Concurrency race condition tests, unauthorized rejection tests, failure-mode tests. |

---

## Failure-Mode Thinking

Before declaring a backend task complete, review:
- What happens if the database is temporarily unreachable?
- What happens if two requests arrive simultaneously for the same resource?
- What happens if a client drops connection mid-transaction?
- What happens if a malformed parameter is passed?

---

## Stop Condition

Once the required backend behavior is implemented, risk-scaled tests pass, build/typechecks are clean, and no material security or data integrity flaw remains: **STOP.** Do not add speculative microservices, caching layers, or redundant abstractions.
