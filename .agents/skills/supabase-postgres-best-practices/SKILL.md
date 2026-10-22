---
name: supabase-postgres-best-practices
description: Postgres and relational database performance, schema design, concurrency, and reliability best practices. Use when designing schemas, writing SQL queries, handling transactions and row locks, configuring migrations, or troubleshooting query performance.
license: MIT
---

# Relational Database & Postgres Engineering Guide

Provide evidence-driven, production-grade guidance for relational database schemas, transactions, query efficiency, and concurrency control. 

Never recommend indexes, tables, partitioning, read-replicas, or caching without concrete evidence from actual query patterns or performance bottlenecks.

---

## 1. Schema Design & Data Integrity

Enforce integrity at the database layer where invariants cannot be bypassed by application-level bugs:

- **Primary Keys**: Use UUIDv4/UUIDv7 or auto-incrementing big integers with consistent naming (`id`).
- **Foreign Keys**: Always define explicit foreign key references and determine correct cascade behavior:
  - `ON DELETE RESTRICT` or `NO ACTION` for entities that must preserve historical audit integrity (e.g., invoices, payments, user transactions).
  - `ON DELETE CASCADE` only for tightly owned child records that have no independent meaning (e.g., session tokens, order line items).
  - `ON DELETE SET NULL` for optional references where child entities survive parent deletion.
- **Check Constraints**: Enforce domain invariants in the schema (e.g., `CHECK (price >= 0)`, `CHECK (end_time > start_time)`, `CHECK (status IN ('PENDING', 'CONFIRMED', 'CANCELLED'))`).
- **Unique Constraints & Indexes**: Use unique constraints or partial unique indexes to eliminate duplicate business records (e.g., `CREATE UNIQUE INDEX ... WHERE is_active = true` for single active states).
- **Timezone Awareness**: Always use `timestamptz` (timestamp with time zone) for UTC-normalized storage.

---

## 2. Evidence-Based Indexing

Do not add indexes speculatively. Every index carries write overhead, vacuum overhead, and memory cost.

- **Index on Query Patterns**: Index columns that appear in high-frequency `WHERE` filters, `JOIN` conditions, and `ORDER BY` clauses.
- **Composite Index Column Order**: Put high-cardinality equality columns first, followed by range/sort columns (`WHERE tenant_id = ? AND created_at > ?` → `INDEX (tenant_id, created_at)`).
- **Partial Indexes**: For queries that inspect a subset of rows, use partial indexes to save disk and memory (e.g., `WHERE status = 'PENDING'` or `WHERE deleted_at IS NULL`).
- **Covering Indexes**: Use `INCLUDE` to satisfy read-heavy queries directly from the index without table heap lookups when justified by query volume.
- **Foreign Key Indexing**: Postgres does not automatically index foreign keys. Add indexes on foreign keys only when parent-child joins or cascade deletions occur frequently.

---

## 3. Concurrency, Locking & Race Conditions

Protect state transitions and shared resources against concurrent access:

- **Row-Level Locking (`FOR UPDATE`)**: When reading state that must immediately be updated based on business logic (e.g., inventory count, available booking slots, balance deduction), acquire exclusive row locks:
  ```sql
  SELECT current_participants, max_capacity 
  FROM sessions 
  WHERE id = $1 
  FOR UPDATE;
  ```
- **Lock Scope**: Keep locked transactions as short as possible. Never invoke external HTTP APIs, slow hashing, or network calls while holding a database row lock.
- **Deadlock Prevention**: Always acquire locks across multiple rows in a deterministic order (e.g., sorted by primary key ID).
- **Optimistic Locking**: For lower-contention entities, prefer version columns (`WHERE id = $1 AND version = $2`) over pessimistic row locks.

---

## 4. Query Efficiency & Access Patterns

Eliminate silent database killers before production deployment:

- **Prevent N+1 Queries**: Replace sequential queries inside application loops with batch queries (`WHERE id IN (...)`) or structured relational joins.
- **Bounded Queries & Mandatory Pagination**: Never expose unbounded `SELECT *` endpoints. Enforce maximum page limits (`LIMIT $1`, with max 50–100 items).
- **Keyset / Cursor Pagination**: For large, continuous datasets, prefer keyset pagination (`WHERE (created_at, id) < ($last_time, $last_id) ORDER BY created_at DESC, id DESC LIMIT 20`) over high-offset pagination (`OFFSET 100000`).
- **Lean Selects**: Fetch only the columns needed by the application; avoid wide `SELECT *` across large text, JSONB, or BLOB columns.

---

## 5. Migration Safety & Connection Lifecycle

- **Non-Blocking DDL**:
  - Add nullable columns or columns with defaults carefully (in modern Postgres, constant defaults are metadata-only, but avoid volatile defaults).
  - Use `CREATE INDEX CONCURRENTLY` on high-traffic production tables to avoid table read/write locks.
- **Reversible & Idempotent**: Write migrations with safe rollback paths and deterministic up/down execution.
- **Connection Pooling**: Size application connection pools appropriately (typically 10–20 per service replica rather than hundreds). Ensure connections are returned to the pool immediately upon request completion or error.

---

## 6. Definition of Done & Stop Conditions

A database-related change is complete when:
1. Invariants are enforced via foreign keys, checks, or unique constraints.
2. High-contention workflows protect against race conditions using appropriate locking or transactions.
3. Queries are bounded with pagination and free of obvious N+1 loops.
4. Schema migrations are tested against a local database instance.
5. Stop immediately when query correctness, integrity, and safety requirements are satisfied. Do NOT add speculative indexes, partitioning, or caching without measured latency or volume evidence.
