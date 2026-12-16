# dgrimaldi-minimal-subagent

A minimal [pi](https://pi.dev) package that adds a `subagent` tool: delegate a task to a
specialized agent running as a local llama.cpp model in its own tmux pane, as an interactive
pi session. The subagent's output is shown to you for review (approve / edit / reject)
before anything returns to the parent agent — there is no auto-approve path. Completion is
the child process exiting (`/quit` in the pane, or a crash); there is no separate
completion-signal protocol.

## Requirements

- pi with extension/package support
- tmux (each subagent gets its own tmux window)
- A local llama.cpp server exposing an OpenAI-compatible `/v1` API (default `http://127.0.0.1:8080/v1`)

## Getting started

Install the package from this directory:

```bash
pi install /path/to/dgrimaldi-minimal-subagent
```

Then invoke the tool from pi, e.g. "use the subagent tool to run task X with agent Y".

## Architecture

Vertical slice under `extensions/src/subagent/`, organized by layer:

- `domain/` — pure data and contracts, no I/O, no pi imports: `types.ts` (agent specs, run
  lifecycle), `config.ts`, `errors.ts` (closed union), `port.ts` (the two ports).
- `composition/` — `runSubagent` orchestrates the lifecycle against the ports and returns
  typed results; it never throws and never performs I/O itself.
- `api/` — pi integration: tool registration plus the adapter implementations of the ports.

Ports:

- `SubagentBackendPort` — `spawn` / `waitForOutput` / `kill`. The tmux adapter spawns a
  window running an interactive child (`pi --session <file> --model <llm> --no-extensions
@<prompt>`); a generated wrapper records the exit code to a sidecar when pi exits, and
  the adapter polls the sidecar plus pane liveness. On exit code 0 it captures the last
  assistant message from the session JSONL. The tmux-availability check (`$TMUX` set +
  `tmux` CLI present) lives only here and surfaces as `tmux_unavailable`. The child
  resolves `--model <provider>/<id>` through your pi `models.json` provider registration;
  this extension never injects the base URL.
- `ReviewGatePort` — `review`: blocks until a human decides (`select` approve / edit /
  reject in the parent UI, `editor` prefilled with the captured text for edits; cancelling
  a prompt maps to `review_rejected`). Nothing leaves `runSubagent` before a review
  decision exists.

Invariants (documented in `composition/subagent.ts`): spawn failure returns
`tmux_unavailable` with nothing spawned; timeout / failed child / empty output kill the
pane and return a typed error; the review gate maps approve → approved, edit → edited,
reject → `review_rejected`; the pane is killed in a `finally` on every exit path; the
concurrency cap (`config.maxConcurrency`) is enforced by the caller.

Error union: `tmux_unavailable`, `agent_unknown`, `spawn_failed`, `child_failed`,
`timeout`, `empty_result`, `review_rejected`.

tmux note: with tmux's default `remain-on-exit off`, the pane closes as soon as its
process exits. Live-pane inspection therefore covers the run; review reads the captured
text. The `finally` kill is a safety net for hung or half-dead paths where the pane is
still alive.

### v1 mechanics

- **Run directory** — `$TMPDIR/pi-subagent/<runId>/` holds `prompt.txt` (the task),
  `run.sh` (generated wrapper), `done.exit` (exit-code sidecar) and `session.jsonl` (the
  child's session, named explicitly via `--session`). It is removed when the window is
  killed.
- **Wrapper** — the generated `run.sh` is two lines:

  ```sh
  pi --session "<dir>/session.jsonl" --model "<model>" --no-extensions @"<dir>/prompt.txt"
  echo $? > "<dir>/done.exit"
  ```

  The task is passed as an `@file` argument so no shell quoting is involved; the model id
  is validated at config load against a safe charset before it ever reaches the wrapper.

- **Polling** — every 500 ms: a parseable `done.exit` ends the wait (non-zero →
  `child_failed` with that code); otherwise pane liveness is checked with
  `tmux list-panes -t =<window>` (exact-match target, also used by `kill-window`) and a
  dead pane without a sidecar is `child_failed` with `exitCode: null`. An empty or partial
  sidecar keeps the poll going.
- **Capture** — the last `assistant` message in the session JSONL, text blocks joined with
  newlines and trimmed; nothing left is `empty_result`. Corrupt lines are skipped.
- **Config** — `config.json` next to the extension entry, strict (unknown keys rejected);
  agents are `agents/*.md` parsed with pi's `parseFrontmatter` (frontmatter carries name /
  description / tools / model, body becomes the child's system prompt). Duplicate agent
  names: first wins, later ones warn; an empty system prompt or unsafe model id skips the
  agent with a warning.
- **Tool surface** — success returns `[subagent approved|edited]` plus the returned text;
  typed errors are rendered through `describeError` as `isError` results. Concurrency is
  enforced by a caller-side semaphore over `config.maxConcurrency`.

## Design decisions

The one thing that had to be decided first is **what ends a run**, because everything else
(how output is captured, how failure is told apart from success, what the human can do and
when) follows from it. Three shapes were considered:

1. **Headless one-shot** (`pi -p`) plus the UI review gate. Simplest pipeline, but the run
   is a black box: no live inspection, no steering, and a hung child is indistinguishable
   from a slow one until a timeout fires.
2. **Interactive child plus a completion protocol** (wrapper waits for a `done` command or
   sentinel, then quits). The human controls exactly when the run ends, but the protocol is
   invented machinery: the wrapper must take over pane input, a crash looks identical to a
   clean finish, and "finished" has to be re-derived from sentinels everywhere.
3. **Interactive child, completion = process exit** (chosen). Pi's own exit _is_ the
   completion signal, so nothing new is invented: the wrapper only records `echo $?`.
   Clean quit (exit 0) and crash (non-zero) are distinguished for free; the pane closes
   itself via tmux's default `remain-on-exit off`; follow-up steering during the run is
   just typing into the pane. Review still happens after capture, in the parent UI, so the
   "no output leaves `runSubagent` before a verdict" invariant holds either way.

Consequences accepted with choice 3:

- Review sees the captured text, not a live pane; edit-in-pane after the fact is future
  work (the gate's editor covers edits).
- No mid-turn capture rule in v1: "final output" is whatever the last assistant message
  says when the process exits.
- No timeout: an abandoned child runs until it exits or its pane dies. Deliberate — the
  abandonment policy is deferred, and a premature timeout would misreport `timeout` for a
  slow local model.
- The base URL is not injected into the child. Provider registration belongs to pi's own
  `models.json`; the extension stays a non-invasive caller of `pi`.

## Status

Scaffold. The tool is registered and the domain model (types, ports, error union, config)
is in place. The execution pipeline — tmux backend adapter, review-gate adapter, config
loading (`config.json` + `agents/*.md`) — is still being implemented; see the TODO notes
under `extensions/src/subagent/`.

## Future requests

v1 is the interactive-takeover shape: the child is a live pi session in its pane, the
human can type follow-ups into it while it runs, and process exit ends the run. Deferred:

1. **Mid-turn completion capture** — what "final output" means when the human finishes
   while the child is still streaming (last completed assistant message vs wait for
   pane idle).
2. **Abandonment policy** — human-scale timeout vs none; killing the pane as reject.
   Parent-abort (`signal`) wiring is deferred together with this: an interrupted parent
   run leaves its pane alive in v1.
3. **Post-completion continuation** — resuming or steering a finished session. In v1 the
   pane is gone once the gate verdict lands; follow-ups only work while the child is
   alive, and new work is a fresh run.

## License

MIT
