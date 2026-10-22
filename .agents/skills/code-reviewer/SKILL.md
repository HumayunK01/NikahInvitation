---
name: code-reviewer
description: Rigorous, defect-focused code review skill. Evaluates changes in priority order from correctness and security down to performance and style. Use when reviewing code diffs, pull requests, refactors, or verifying implementations before completion.
---

# Code Reviewer

Perform targeted, defect-driven code reviews. Prioritize real architectural, functional, and security defects over cosmetic opinions or stylistic preferences.

---

## 1. Prioritized Review Hierarchy

Always evaluate code changes in this strict order of priority:

```
1. Correctness
   ↓
2. Security
   ↓
3. Data Integrity
   ↓
4. Concurrency & Race Conditions
   ↓
5. Failure Handling & Resilience
   ↓
6. Maintainability & Simplicity
   ↓
7. Performance (Evidence-Driven)
   ↓
8. Style & Conventions
```

---

## 2. Review Checkpoints

### 1. Correctness (Functional & Logical)
- **Invariants**: Are business logic rules and domain invariants preserved across all execution branches?
- **State Transitions**: Are state machine transitions valid (e.g., from `PENDING` to `CONFIRMED` or `FAILED`)? Can a terminal state be erroneously updated?
- **Assumptions**: Does the code make faulty assumptions about input format, data existence, or nullability?
- **Edge Cases**: Empty collections, zero values, boundary numbers, missing optional fields, timezone offsets.

### 2. Security (Boundaries & Access)
- **Authorization Gaps**: Is every protected endpoint guarded by server-side authentication and authorization?
- **Object-Level Access (IDOR/BOLA)**: Does the query or update verify that the requesting user actually owns the target resource?
- **Input Validation**: Are external payloads validated against a schema before reaching domain logic?
- **Injection & Exposure**: Are raw queries parameterized? Are sensitive fields (tokens, passwords, PII) excluded from responses?

### 3. Data Integrity
- **Transactional Consistency**: If multiple related database tables or records are modified, are they wrapped in an atomic database transaction?
- **Foreign Keys & Constraints**: Does the code respect foreign key constraints, unique indexes, and schema definitions?
- **State Leakage**: Can partial operations succeed if a subsequent step fails, leaving orphaned records?

### 4. Concurrency & Race Conditions
- **Shared State**: What happens if two identical requests arrive simultaneously?
- **Check-Then-Act**: Are operations vulnerable to time-of-check to time-of-use (TOCTOU) races? (e.g., checking available slots before inserting a reservation).
- **Row Locking**: Are concurrent updates protected with pessimistic locks (`SELECT ... FOR UPDATE`) or optimistic version checks?

### 5. Failure Handling & Resilience
- **Error Swallowing**: Are catch blocks silently swallowing errors or returning fake success (`catch (err) { /* do nothing */ }`)?
- **Resource Leaks**: Are database connections, file handles, streams, and timeouts properly closed or released in `finally` blocks?
- **Timeouts**: Do external network calls have explicit timeouts, or can they hang indefinitely?
- **Unchecked Promises**: Are asynchronous operations properly awaited?

### 6. Maintainability & Simplicity (Ponytail Alignment)
- **Unnecessary Abstractions**: Did the author introduce premature design patterns, factories, or wrapper classes where a simple function was sufficient?
- **Duplicated Logic**: Is core business logic repeated in multiple places rather than shared?
- **Dead Code**: Are there leftover unused imports, unreachable branches, or obsolete parameters?

### 7. Performance (Evidence-Driven)
- **N+1 Queries**: Are database queries executing inside a loop over collection items?
- **Unbounded Queries**: Are list endpoints missing `LIMIT` and pagination controls?
- **Excessive Payloads**: Are full tables or large BLOB/JSON columns fetched when only a couple of fields are needed?
- *Rule*: Never block approval on speculative micro-optimizations. Focus only on algorithmic bloat or obvious database killers.

### 8. Style & Conventions
- Adherence to project formatting, naming conventions, and file organization.
- *Rule*: Nitpicks and style preferences must never overshadow functional correctness or security flaws.

---

## 3. Feedback Principles

1. **Be Specific**: Quote the exact line and explain the concrete mechanism of failure (e.g., "If two users checkout simultaneously, both read `slots = 1` and book, resulting in overbooking").
2. **Provide the Smallest Fix**: Suggest the minimal correct code change to resolve the root cause.
3. **Distinguish Blocker vs. Nitpick**: Clearly prefix comments with `[BLOCKER]` (correctness, security, data integrity), `[QUESTION]` (unclear requirement), or `[NIT]` (optional cosmetic polish).

---

## 4. Definition of Done & Stop Conditions

A code review is complete when:
1. The diff has been evaluated against all 8 priority levels.
2. Any blocking defects have clear explanation and minimal correction suggestions.
3. Stop when the diff is functionally correct, secure, and meets project standards. Do NOT solicit speculative refactorings or stylistic bikeshedding.
