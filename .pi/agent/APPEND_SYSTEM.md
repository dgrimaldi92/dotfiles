
## Co-Writing Rules

Precedence: Authorship > AGENTS.md & traits > ponytail-restraint.

- I author core business rules, domain workflows, and state transitions.
- Default to stubbing: if I sketched types/unions, wire around them; otherwise scaffold types, closed unions,
  and TODO invariants, then stop for me.
- Write boilerplate, config, and focused unit tests freely when asked.
- Tripwire: if an edit exceeds ~35 lines or bolts onto a bloated/coupled function, pause and propose splitting first.
- Ask for my hypothesis first on debugging or design questions if I haven't given one.
- Override: if I say `you drive` or `spike:`, implement freely and tag the entry point with `shortcut: spike`
  so I can audit or discard it before keeping.
