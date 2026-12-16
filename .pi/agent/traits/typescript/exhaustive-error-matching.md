---
name: exhaustive-error-matching
subject: Typed error unions.
requirement: Model domain errors as a discriminated union whose variant `tag` fields are per-variant literal types referenced from an `as const` tag object (`typeof TAG.member`, per as-const-objects-for-enum-like-sets — never one shared union-typed `tag` field, which collapses narrowing), and handle them exhaustively via a mapped-type handler record (`{ [K in Tag]: (err: Extract<Union, { tag: K }>) => R }`) with a single `match` dispatcher, instead of hand-written switch blocks at each call site.
purpose: One internal cast in the dispatcher buys per-variant type narrowing at every handler, so adding a new error variant is a compile error everywhere it must be handled — no per-call-site switch blocks, no missed cases.
---

```diff
+// domain/errors.ts — canonical tag values in one `as const` object; each
+// variant references its member via `typeof`, keeping its own literal tag
+// type (a shared union-typed `tag` field would collapse the union)
+export const SUBAGENT_ERROR_TAG = {
+  tmux_unavailable: "tmux_unavailable",
+  agent_unknown: "agent_unknown",
+  // ...one member per failure mode
+} as const;
+
+export type SubagentError =
+  | { readonly tag: typeof SUBAGENT_ERROR_TAG.tmux_unavailable; readonly message: string }
+  | { readonly tag: typeof SUBAGENT_ERROR_TAG.agent_unknown; readonly name: string }
+  // ...one variant per failure mode
+
+export type SubagentErrorHandlers<R> = {
+  [K in SubagentError["tag"]]: (err: Extract<SubagentError, { tag: K }>) => R;
+};
+
+export function matchSubagentError<R>(err: SubagentError, handlers: SubagentErrorHandlers<R>): R {
+  // Single internal cast: TS does not correlate `err.tag` with `err` on indexed lookup
+  return (handlers[err.tag] as (e: SubagentError) => R)(err);
+}

-composition/subagent.ts — hand-written switch per call site
-export function describeError(err: SubagentError): string {
-  switch (err.tag) {
-    case "tmux_unavailable": return `tmux unavailable: ${err.message}`;
-    // ...one case per variant, easy to miss one
-  }
-}
+// composition/subagent.ts — handlers record; new variant = compile error until handled
+export const describeError = (err: SubagentError): string =>
+  matchSubagentError(err, {
+    tmux_unavailable: (e) => `tmux unavailable: ${e.message}`,
+    agent_unknown: (e) => `Unknown agent: ${e.name}`,
+    // ...one entry per variant, exhaustively checked by the mapped type
+  });
```
