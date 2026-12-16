---
description: Audit changed code against matching global traits (read-only)
argument-hint: "[optional target files]"
---

# Review changed code against traits. Target: $ARGUMENTS (default: working tree)

1. Run `git diff` and `git status` (to include untracked files) and note the languages of the changed files.
    If there aren't diff or no git repository is initialized,  treats the working tree as new.
2. Read top-level `~/.pi/agent/traits/*.md` (general traits) plus only the matching language subfolder(s)
    under `~/.pi/agent/traits/` (e.g., `typescript/` for `.ts`/`.tsx`, `python/` for `.py`),
    plus `.agents/traits/*.md` if it exists. If no matching traits exist, say so and stop.
3. Inspect the changed files and their immediate surrounding context.
4. For each violated trait, report: trait `name`, file and line number, what violates `requirement`, and a brief fix.
5. Do NOT edit any files—report findings only. If everything passes, say so in one line.
