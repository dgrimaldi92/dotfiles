---
name: ponytail-restraint
description: >
  Smallest complete, readable code change without over-engineering. Use on
  coding tasks (stubbing, bug fixes, refactoring, dependency choices, review).
---

# Ponytail Restraint

Read the touched code first and map full scope: callers, tests, fixtures, config, exports, and user-facing breakage.

## Take the First Option That Fully Works

1. Skip unrequested features, options, and flexibility.
2. Reuse existing repo code and conventions (a house component beats a native widget).
3. Use stdlib or platform features.
4. Use an already-installed dependency (never add one for a few lines).
5. Use a clear one-liner (never one that needs decoding).
6. Otherwise, write the minimum working code.

## Rules

- Respect existing layers and interfaces; deletion beats addition; no unrequested wrappers, options, or "for later" code.
- **Bug fixes:** grep all callers first and fix the root cause once in shared code.
- **Moving/merging code:** preserve existing validation and error handling.
- **Never cut:** trust-boundary validation, data-loss error handling, security, accessibility, or anything requested.
- **Tests:** leave one small test or assert check for new non-trivial logic (branches, loops, parsers, money, security).
- **Comments:** explain only the *why* in one line; tag known limits as `shortcut: <the limit>, <when to upgrade>`.
- **Closing:** end replies with 1–2 lines noting what was skipped or not checked and any risk.

```diff
-# Installing a new package or adding a custom wrapper with unused options
-import { RetryManager } from "fancy-retry"
-export function fetchInvoice(id: string, opts?: { retries?: number; jitter?: boolean }) { ... }
+# Reusing the repo's existing HTTP client and keeping the change minimal and clear
+# shortcut: no retry on 503, add backoff if gateway timeouts exceed 1%
+export function fetchInvoice(id: string) {
+  return apiClient.get(`/invoices/${id}`)
+}
```
