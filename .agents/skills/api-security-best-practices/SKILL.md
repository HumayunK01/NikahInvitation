---
name: api-security-best-practices
description: Architecture-aware API security specialist. Guides authentication, authorization, IDOR/BOLA prevention, input sanitization, injection defense, token lifecycles, session security, rate limiting, and safe error handling without forcing specific libraries.
---

# API Security Best Practices

This skill provides defensive, architecture-aware security guidance for API endpoints and data boundaries. It prioritizes practical exploit prevention over generic checklists, reasoning from the project's actual language, framework, database, and authentication mechanisms.

---

## Core Security Disciplines

### 1. Authentication & Token Management
- **Token Strategy**:
  - Distinguish short-lived credentials (access tokens) from persistent credentials (refresh tokens/sessions).
  - Persist refresh tokens as cryptographically secure hashes (e.g., SHA-256) rather than plaintext strings.
  - Implement token rotation: issuing a new refresh token invalidates the previous one. If a revoked or superseded token is presented, trigger replay detection and revoke the active session.
- **Session Revocation**:
  - Support instant invalidation on user password changes, account suspension, or explicit logout.
- **Cookie Hardening**:
  - For browser clients, store session tokens in cookies configured with `HttpOnly: true`, `SameSite: Strict` (or `Lax` if cross-site navigation is required), and `Secure: true` in production environments.

### 2. Authorization & Broken Object-Level Access (BOLA/IDOR)
- **Zero Client Trust**:
  - Enforce authorization server-side on every protected route. Never trust caller claims sent in the request body regarding user identity or permissions.
- **Resource Ownership Verification**:
  - When accessing or modifying a specific entity by identifier (`/orders/:id`, `/receipts/:id`), verify that the entity belongs to the authenticated user (`entity.userId === req.user.id`) unless the user possesses explicit elevated roles (`ADMIN`).
- **Role-Based Access Control (RBAC)**:
  - Enforce least privilege. Verify role membership at the route or controller boundary before executing business logic.

### 3. Boundary Validation & Injection Prevention
- **Strict Ingress Schema Validation**:
  - Validate parameters, query strings, and request bodies against strict schemas using the project's idiomatic validation tool (e.g. Zod, Joi, Pydantic, Marshmallow, or native validators).
  - Strip or reject unexpected fields to eliminate **Mass Assignment** vulnerabilities.
- **Injection Defenses**:
  - **SQL / NoSQL Injection**: Always utilize parameterized queries, prepared statements, or ORM/query builder parameter binding. Never concatenate untrusted strings into query text.
  - **Command Injection**: Avoid spawning shell interpreters (`child_process.exec`, `os.system`). Use structured argument arrays (`execFile`, `subprocess.run(["cmd", arg])`).
  - **Path Traversal**: Validate and sanitize file paths using basename extraction and path boundary checks (`path.resolve`).

### 4. Abuse Mitigation & Request Throttling
- **Targeted Rate Limiting**:
  - Apply strict rate limits to sensitive endpoints (e.g., login, password reset, checkout, OTP verification) to prevent brute-force attacks and credential stuffing.
  - Apply general bucket rate limiting globally to mitigate denial-of-service attempts.
- **Payload Bounding**:
  - Cap HTTP request body parser sizes (e.g. `limit: '10kb'` for standard JSON) to protect against memory exhaustion attacks.

### 5. Transport & Security Headers
- **Security Headers**:
  - Enforce standard defensive HTTP headers (via libraries like Helmet or native server configuration):
    - `Content-Security-Policy`: Restrict unauthorized script execution and iframe embedding (`frame-ancestors 'none'`).
    - `X-Frame-Options: DENY`: Mitigate clickjacking.
    - `X-Content-Type-Options: nosniff`: Prevent MIME-type sniffing.
    - `Strict-Transport-Security` (HSTS): Enforce HTTPS in production.
- **CORS Whitelisting**:
  - Configure explicit origin whitelists. Never set `Access-Control-Allow-Origin: *` when `Access-Control-Allow-Credentials: true` is active.

### 6. Information Disclosure & Error Handling
- **Sanitized Error Envelopes**:
  - In production, mask internal error details, database error strings, SQL syntax, and stack traces. Return consistent, generic error messages to clients.
- **Sensitive Log Redaction**:
  - Ensure logging middleware scrubs passwords, session secrets, bearer tokens, credit card numbers, and PII before writing to log streams.

### 7. Webhook & Replay Protection
- **Signature Verification**:
  - When consuming third-party webhooks (Stripe, GitHub, etc.), verify cryptographic signatures using raw request bodies before processing payloads.
- **Timestamp & Nonce Checks**:
  - Protect against replay attacks by asserting that webhook timestamps fall within a reasonable tolerance window (e.g. 5 minutes).

---

## When to Engage vs. Delegate

- **Engage `api-security-best-practices`**: When designing or implementing endpoints, authentication flows, authorization middleware, input boundaries, or security headers.
- **Delegate to `security-audit`**: When conducting a formal vulnerability assessment or reviewing code for confirmed exploitable flaws.
- **Delegate to `supabase-postgres-best-practices`**: For deep database-level row security (RLS) policies and SQL-level privilege grants.

---

## Stop Condition

Once the specified boundary is protected, server-side authorization is verified, input is validated, and tests confirm unauthorized requests are rejected (HTTP 401/403): **STOP.** Do not add speculative cryptography or redundant custom security frameworks.
