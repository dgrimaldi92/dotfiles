---
name: exhaustive-error-matching
subject: Typed domain error unions (Python 3.15+).
requirement: >
  Model domain errors as a `type` union of `@final @dataclass(frozen=True, slots=True)` variants
  (no string codes, no bare `Exception` hierarchies for expected failures).
  Use immutable built-ins (`frozendict`, `tuple`, `frozenset`) for any structured error payload—never mutable `dict`/`list`.
  Use `sentinel()` for payload-free markers only when checked with `is` or a dotted namespace in `match`; otherwise prefer an empty frozen dataclass so `match`/`case` stays uniform.
  Handle the union exhaustively with `match`/`case` ending in `case _: assert_never(err)` so `ty`/`mypy` fails on unhandled variants.
purpose: Keeps error variants closed, truly immutable, and hashable (including under free-threading), while turning any missed error variant into a static type error.
---

```diff
+# domain/errors.py — closed, immutable 3.15 error union
+from dataclasses import dataclass
+from typing import final
+
+@final
+@dataclass(frozen=True, slots=True)
+class TmuxUnavailable:
+    message: str
+    context: frozendict[str, str] = frozendict()
+
+@final
+@dataclass(frozen=True, slots=True)
+class AgentUnknown:
+    name: str
+
+type SubagentError = TmuxUnavailable | AgentUnknown

-# composition/subagent.py — isinstance chain with silent fallback
-def describe_error(err: SubagentError) -> str:
-    if isinstance(err, TmuxUnavailable):
-        return f"tmux unavailable: {err.message}"
-    return "unknown error"  # silently swallows new variants
+# composition/subagent.py — exhaustive match; new variant = typecheck error
+from typing import assert_never
+
+def describe_error(err: SubagentError) -> str:
+    match err:
+        case TmuxUnavailable(message=msg):
+            return f"tmux unavailable: {msg}"
+        case AgentUnknown(name=name):
+            return f"Unknown agent: {name}"
+        case _:
+            assert_never(err)
```
