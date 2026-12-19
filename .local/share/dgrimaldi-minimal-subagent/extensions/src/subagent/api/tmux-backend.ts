/**
 * tmux adapter for SubagentBackendPort — the only module allowed to shell out
 * to tmux or spawn child pi processes. Implements the run-directory / wrapper /
 * polling design documented under "v1 mechanics" in the README.
 */
import type { SubagentConfig } from "../domain/config.js";
import { SUBAGENT_ERROR_TAG } from "../domain/errors.js";
import type { PortResult } from "../domain/port.js";
import type { SpawnedRun, SubagentOutput, SubagentRequest } from "../domain/types.js";

/**
 * Spawns and observes child pi processes, one per tmux window/pane.
 * Inspiration: ~/.local/share/pi-subagent/.../tmux/{pane-spawner,result-reader}.ts
 * and amosblomqvist/pi-subagents (child = isolated `pi` process, prompt via
 * stdin/file, result via stdout file).
 */
export interface SubagentBackendPort {
  /**
   * Create a new tmux window running:
   *   pi -p --model <llamacpp model> < task-prompt > result-file
   * with PI provider env pointed at the local llama.cpp baseUrl.
   * Invariants:
   *  - window name sanitized (no spaces/specials) and unique per runId,
   *  - must fail with tmux_unavailable when process.env.TMUX is unset,
   *  - child inherits cwd (or request.cwd) and nothing else from the parent.
   */
  spawn(request: SubagentRequest): Promise<PortResult<SpawnedRun>>;

  /**
   * Block until the child writes its result file (or the process exits),
   * then return the captured output. Invariants:
   *  - enforces config.runTimeoutMs -> timeout error,
   *  - exit code != 0 -> child_failed (stderr tail may go in message/log),
   *  - empty stdout -> empty_result,
   *  - honors an external abort (parent cancellation) -> kill pane, then
   *    return the corresponding error.
   */
  waitForOutput(run: SpawnedRun, signal: AbortSignal): Promise<PortResult<SubagentOutput>>;

  /** Best-effort kill of the pane/window; never fails the caller. */
  kill(run: SpawnedRun): Promise<void>;
}

/**
 * Create the backend for one run pipeline. `config` supplies runTimeoutMs,
 * which waitForOutput enforces (per the port contract).
 */
export function createTmuxBackend(config: SubagentConfig): SubagentBackendPort {
  void config;
  return {
    async spawn(request: SubagentRequest): Promise<PortResult<SpawnedRun>> {
      void request;
      // TODO: implement. Invariants / edge cases:
      //  - $TMUX unset or the tmux CLI missing -> tmux_unavailable, nothing spawned;
      //  - prepare $TMPDIR/pi-subagent/<runId>/: prompt.txt (the task), run.sh
      //    (generated wrapper), done.exit (exit-code sidecar), session.jsonl;
      //  - `tmux new-window -d -n <sanitized-name>` runs the wrapper:
      //      pi --session "<dir>/session.jsonl" --model "<model>" --no-extensions @"<dir>/prompt.txt"
      //      echo $? > "<dir>/done.exit"
      //  - window name sanitized (no spaces/specials) and unique per runId; the
      //    model id was validated at config load (safe charset) so it never needs
      //    shell quoting here — the task goes via the @file argument;
      //  - child inherits request.cwd (or the parent's cwd) and nothing else;
      //    the base URL is NOT injected (the child resolves the model through
      //    pi's own models.json provider registration);
      //  - tmux refuses to create the window -> spawn_failed.
      return { ok: false, error: { tag: SUBAGENT_ERROR_TAG.unimplemented } };
    },

    async waitForOutput(run: SpawnedRun, signal: AbortSignal): Promise<PortResult<SubagentOutput>> {
      void run;
      // TODO: implement. Invariants / edge cases:
      //  - poll every 500 ms; config.runTimeoutMs elapsed -> timeout error;
      //  - parseable done.exit ends the wait: 0 -> capture; non-zero ->
      //    child_failed carrying that code; empty/partial sidecar keeps polling;
      //  - pane liveness via `tmux list-panes -t =<window>` (exact-match target);
      //    dead pane without a sidecar -> child_failed with exitCode: null;
      //  - capture: last assistant message in session.jsonl, text blocks joined
      //    with newlines and trimmed; corrupt lines skipped; nothing left after
      //    trim -> empty_result;
      //  - external abort (parent cancellation) -> kill the pane, then return
      //    the corresponding error.
      //  - Ownership discipline (adapted from fastify's handlerTimeout —
      //    lib/route.js timer setup + lib/wrap-thenable.js stale-result guard):
      //     * arm ONE ownership marker per wait (settled flag or captured poll
      //       handle); anything completing AFTER it is set is discarded — a
      //       done.exit racing the timeout must never win;
      //     * kill-then-report (invariant 2) claims the marker BEFORE killing,
      //       so the run cannot also produce a late success;
      //     * clear the poll interval on EVERY exit path (timeout, child_failed,
      //       external kill), not just the happy one;
      //     * when the deadline and a terminal state (sidecar / dead pane)
      //       collide, the marker picks exactly one winner; the other no-ops.

      return { ok: false, error: { tag: SUBAGENT_ERROR_TAG.unimplemented } };
    },

    async kill(run: SpawnedRun): Promise<void> {
      void run;
      // TODO: best-effort `tmux kill-window -t =<window>`; swallow/log failures
      // and stay idempotent — it is the finally-block safety net and must never
      // fail the caller. Also clear any poll interval waitForOutput registered
      // for this runId (adapter-level runId -> timer map; see the ownership
      // discipline in waitForOutput). Deliberately a no-op in stub state so the
      // never-fails contract holds until real panes exist.
    },
  };
}
