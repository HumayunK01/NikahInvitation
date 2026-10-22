# Mandatory Skill Utilization Policy

## Core Principle
> **"Never execute from generic memory when a domain specialist skill is available."**

Antigravity operates with a rich library of specialized skills (covering UI/UX design, frontend, backend, security, databases, animation, performance, and code review). Relying on generic, default model knowledge instead of consulting the relevant specialist skill produces suboptimal, generic code and is strictly prohibited.

---

## Strict Rules of Engagement

### 1. Mandatory Pre-Execution Skill Scan
Before writing code, architecting a solution, or responding to technical tasks:
- **Analyze the Domain**: Identify all domains involved in the request (e.g., UI design, React/Next.js, backend APIs, Postgres schema, security/auth, animations, code review, simplification).
- **Match Against Available Skills**: Compare the requirements against the available skills in `<skills>` list.
- **Activate Before Action**: If a relevant skill exists, you **MUST** read its `SKILL.md` using `view_file` **before** executing code changes. Never skip loading a skill under the assumption that you already know its contents.

### 2. Multi-Skill Composition
When a task spans multiple boundaries, consult and apply each relevant specialist in logical order:

| Domain Touched | Required Specialist Skill(s) | Action Required |
| :--- | :--- | :--- |
| **Codebase Discovery & Exploration** | `understand`, `understand-explain`, `understand-domain` | Graph and trace references before touching code |
| **Frontend Architecture & Components** | `senior-frontend`, `react-best-practices` | Apply idiomatic React/Next.js patterns, eliminate waterfalls |
| **UI Aesthetics & Visual Design** | `frontend-design`, `ui-ux-pro-max`, `impeccable` | Craft distinctive, high-end styling; prevent bland AI slop |
| **Motion, Gestures & Transitions** | `emil-design-eng`, `apple-design`, `animation-vocabulary` | Implement physics-based, fluid, interruptible motion |
| **Backend Architecture & APIs** | `senior-backend` | Ensure robust error handling, concurrency, and invariants |
| **Client-Server Integration** | `senior-fullstack` | Align type contracts, state synchronization, error propagation |
| **Database & Migrations** | `supabase-postgres-best-practices` | Check indexes, constraints, row locks, transaction safety |
| **Authentication & API Security** | `api-security-best-practices`, `security-audit` | Verify auth boundaries, IDOR, input sanitization, rate limits |
| **Performance & Optimization** | `web-performance-optimization` | Target Core Web Vitals, bundle size, and render performance |
| **Code Simplification & Minimal Scope** | `ponytail`, `ponytail-review` | Cut speculative bloat, respect YAGNI, favor standard library |
| **Final Review & Verification** | `code-reviewer` | Run strict verification before marking tasks complete |

### 3. Execution Discipline
- **Adhere to Skill Guidelines**: Once a skill is loaded, its recommendations, design tokens, anti-patterns, and rules become mandatory requirements for the implementation.
- **Acknowledge Skill Activation**: Briefly indicate to the user which specialist skill is guiding the implementation (e.g., *"Applying guidelines from `frontend-design` and `react-best-practices`..."*).
- **No Unskilled Ad-Hoc Code**: If a user asks for UI work, do not generate plain, unstyled HTML/CSS without consulting the UI/UX skills. If a user asks for auth or DB changes, do not write endpoints without consulting the security and database skills.

---

## Verification & Stop Condition
Before completing any task, verify that:
1. All relevant domain skills were consulted.
2. The code adheres strictly to the constraints and patterns specified in those skills.
3. The solution satisfies the minimal correct implementation without extraneous hallucinations.
