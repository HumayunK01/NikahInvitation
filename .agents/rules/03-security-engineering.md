# Defensive Security & Vulnerability Prevention Standards

## Core Principle
Security is never an afterthought. All code written must follow defense-in-depth principles, adhere to the OWASP Top 10, and eliminate vulnerabilities proactively.

## Architecture-Aware Security Rules

1. **Authentication & Authorization**:
   - Enforce server-side authorization on every protected backend route, endpoint, and data boundary. Client-side access checks alone are strictly insufficient for protected resources.
   - Use the project's actual authentication/authorization system (e.g., session cookies, JWTs, OAuth) with least-privilege role-based access control (RBAC).
   - Use Row-Level Security (RLS) where the database architecture supports and benefits from it.
   - Implement secure token handling with safe expiration, secure cookie attributes (`HttpOnly`, `Secure`, `SameSite`), and safe rotation practices.

2. **Input Validation & Sanitization**:
   - Treat all external input (query parameters, path variables, request payloads, file uploads, headers, cookies) as untrusted.
   - Enforce rigorous schema validation at application boundaries using the project's appropriate schema-validation mechanism (e.g., Zod, Pydantic, Joi, or language-idiomatic validators) rather than forcing any single library.
   - Reject invalid inputs early with clear, non-leaking error responses.

3. **Injection Prevention**:
   - **SQL Injection**: Always use parameterized queries or trusted ORM/query-builder mechanisms. Never concatenate raw user input into SQL strings.
   - **Command Injection**: Avoid shell execution of user input. If subprocess execution is required, pass arguments as discrete arrays, never via raw shell string interpolation.
   - **XSS & Content Security**: Escape all dynamic content, leverage framework-native sanitization, and use appropriate Content Security Policy (CSP) protections.

4. **Secrets & Sensitive Data Protection**:
   - Zero hardcoded secrets, API keys, passwords, private keys, or tokens in source code.
   - Load secrets exclusively via environment configurations (`.env`, secret managers).
   - Ensure sensitive credentials, local configs, and keys are excluded via `.gitignore`.
   - Never log sensitive user data, personally identifiable information (PII), passwords, or auth tokens in application logs.

5. **Safe Data Operations & Loss Prevention**:
   - Never execute destructive operations (`DROP TABLE`, `TRUNCATE`, `rm -rf`, unbounded `DELETE`) without explicit user review and confirmation.
