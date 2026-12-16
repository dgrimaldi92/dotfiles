---
description: Implement a stubbed feature test-first — derive failing tests from its TODO invariants, then write the core logic
argument-hint: "<module-or-feature>"
---
Implement $ARGUMENTS using reverse TDD:

1. Locate the stub (e.g. scaffolded via `/stub`) and read its `TODO:` comments — these list the invariants and edge cases to verify.
2. Write failing tests for each invariant and edge case *before* touching the implementation.
3. Run the tests and confirm they fail for the right reasons.
4. Implement the core logic in the pure domain module (isolated from I/O), making each test pass.
5. Model expected failures as explicit typed error unions; handle them exhaustively at boundaries, catch I/O exceptions only in adapters.
6. When green, run the repo's typecheck and linter, and report any invariant left untested.