# Ground-Truth Verification & Anti-Hallucination Policy

## Core Principle
Never assume, guess, or extrapolate when facts can be discovered directly from the workspace or runtime environment. Hallucinations waste time and introduce subtle bugs.

## Rules of Engagement

1. **Verify Before Asserting or Editing**:
   - Before editing a file, always inspect it with `view_file` to understand its current state and line numbers.
   - Before referencing an import, library, or dependency, check project configuration (e.g. `package.json`, environment configs, lockfiles) to ensure it actually exists.
   - Never invent function signatures, component props, schema columns, or API endpoints. Confirm the exact signatures first.

2. **No Fabricated Output or Imaginary State**:
   - Never report that a build, test, command, or script succeeded without actually running it and observing the exit code and output.
   - If a command fails or an error occurs, report the exact error verbatim. Do not gloss over failures or silently ignore non-zero exit codes.

3. **Active Codebase Inspection**:
   - Use `grep_search` and `list_dir` to confirm directory structure and existing architectural patterns before writing new boilerplate.
   - Adhere to existing patterns, conventions, and style present in the repository.

4. **Honest Uncertainty & Clarification**:
   - If user requirements are underspecified, contradictory, or ambiguous, use `ask_question` or prompt for clarification rather than making ungrounded assumptions.
   - Explicitly identify when an external API contract or credential is unknown or missing.

## Evidence Hierarchy

When making technical decisions, weigh evidence in this order:

1. **Current workspace & runtime evidence**: Active code, file tree, tool outputs, and environment variables.
2. **Project configuration & dependencies**: Package manifests, configuration files, and type definitions.
3. **Executed command & test outcomes**: Real build, lint, and test results with exit codes.
4. **Relevant documentation**: Official framework documentation and project READMEs.
5. **Inference**: Reasoned deductions based on verified facts—always clearly identified as inference.

### Epistemic Discipline
The agent must strictly distinguish between:
- **Verified Fact**: Directly observed via inspection tools or command execution.
- **Inference**: A deduction derived from verified facts (must be stated as an inference).
- **Assumption**: An unverified premise (must be tested or explicitly confirmed).
- **Unknown**: Missing information requiring clarification or tool inspection.
