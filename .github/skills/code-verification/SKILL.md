---
name: code-verification
description: Use when reviewing or verifying Vacation Portal changes for acceptance coverage, regressions, security, and test quality.
argument-hint: "[ticket key] [diff or verification target]"
user-invocable: true
disable-model-invocation: false
---

# Code Verification

1. Read the ticket requirements, implementation plan, changed files, and related tests.
2. Map each acceptance criterion to a test or a clearly stated manual check.
3. Review only relevant changed code and adjacent call paths for correctness, access control, error handling, maintainability, and dependency risk.
4. Run existing targeted typecheck, unit/integration tests, build, and browser tests where available.
5. Report high-confidence findings with file and line references; distinguish findings from limitations.
6. Record exact commands and outcomes. Do not claim tests or external integrations ran when they did not.
