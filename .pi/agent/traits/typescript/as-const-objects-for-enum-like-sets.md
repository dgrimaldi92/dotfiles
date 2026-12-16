---
name: as-const-objects-for-enum-like-sets
subject: Enum-like fixed sets of string values (statuses, kinds, modes, tags).
requirement: Model enum-like value sets as an `as const` object with identity
  key/value pairs rather than `enum` or a bare string-literal union, so values
  stay named, documented, and iterable at runtime without enum footguns. When
  the set is needed as a type, derive a named alias
  ((typeof OBJ)[keyof typeof OBJ]) and reference that alias — never inline the
  indexed access at use sites. Optionally guard a discriminated union keyed by
  the set with a constraint alias over the derived union type (e.g. `type
  EnforceKind<T extends { readonly kind: ObjKind }> = T` applied to the
  variants), so bare-literal or off-set discriminants fail at the definition
  site; skip the wrapper for small, stable unions.
purpose: Runtime discoverability and editor DX (per-member hover docs,
  go-to-references, named constants at construction sites) for fixed value
  sets, per the "TypeScript enums are terrible" talk and the TypeScript
  handbook's Objects vs Enums guidance.
---

```diff
+export const SUBAGENT_STATUS = { approved: "approved", edited: "edited" } as const;
+export type SubagentStatus = (typeof SUBAGENT_STATUS)[keyof typeof SUBAGENT_STATUS];
+
-export type SubagentStatus = "approved" | "edited";
```
