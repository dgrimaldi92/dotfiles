---
description: Save, clarify, or reconcile a global trait in ~/.pi/agent/traits/
argument-hint: "[language] <trait description>"
---
Derive a global trait for: $ARGUMENTS

1. Target directory: `~/.pi/agent/traits/` for general traits, or `~/.pi/agent/traits/<language>/`
    (e.g., `typescript`, `python`, or create if needed) for language-specific traits.
2. Read existing `*.md` files in that target directory first.
3. Compare against existing traits:
   - **Overlaps or existing wording is too narrow/broad:** Propose clarifying (and renaming if needed) the existing file instead of creating a duplicate.
   - **Conflicts:** Propose an explicit reconciliation of the conflicting traits.
   - **Distinct:** Draft a new `<target-dir>/<kebab-name>.md`.
4. Keep frontmatter (`subject`, `requirement`, `purpose`) strictly domain-neutral and
    reusable across repos—strip project-, domain-, or feature-specific names.
    Put concrete code examples only in the `diff` body.
5. Use this exact format:

```markdown
---
name: <kebab-name>
subject: <narrow, domain-neutral scope of what is assessed>
requirement: <clear, verifiable, reusable rule>
purpose: <what this preference protects>
---

```diff
-<bad pattern>
+<preferred pattern>
```
```

6. Show the proposed create, update, or reconciliation and wait for my approval before writing.
