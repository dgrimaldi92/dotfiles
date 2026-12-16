## Engineering Standards

- Strict types and linting at all boundaries. No type escapes or lint suppressions unless approved and marked
  `shortcut:`. Run the repo's typecheck and linter after edits.
- Organize by business domain (vertical slices), not generic buckets (`utils/`, `helpers/`). Keep domain logic pure
  and isolated from I/O.
- Model expected domain failures as explicit typed error return values handled exhaustively at boundaries; catch
  I/O exceptions at adapters.
- When I correct a recurring preference, offer to save a trait in `.agents/traits/<name>.md` (`name`, `subject`,
  `requirement`, `purpose`, plus a minimal diff example).
