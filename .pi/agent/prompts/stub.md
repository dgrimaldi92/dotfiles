---
description: Scaffold a minimal domain stub (types, error unions, signatures) without implementing core logic
argument-hint: "<feature>"
---
Scaffold a minimal stub for: $ARGUMENTS

1. Inspect surrounding domain code and note what existing primitives we can reuse.
2. Place the stub in the right business-rule module, isolated from I/O.
3. If I already sketched types or error unions, wire around them; otherwise define strict input/output types, explicit domain error types, and signatures with `TODO:` comments listing invariants and edge cases.
4. Stop before implementing the core logic.