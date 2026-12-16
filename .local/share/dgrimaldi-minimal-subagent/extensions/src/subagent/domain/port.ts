/**
 * Ports: the seams between pure domain orchestration and the outside world.
 * Implementations live in adapters (tmux pane spawner, pi UI review gate) and
 * are the only code allowed to do I/O. Domain code programs against these.
 */
import type { SubagentError } from "./errors.js";
import type { ReviewDecision, SpawnedRun, SubagentOutput, SubagentRequest } from "./types.js";

/** Success-or-typed-error return; composition never throws domain failures. */
export type PortResult<A> =
  | { readonly ok: true; readonly value: A }
  | { readonly ok: false; readonly error: SubagentError };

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
  waitForOutput(run: SpawnedRun): Promise<PortResult<SubagentOutput>>;

  /** Best-effort kill of the pane/window; never fails the caller. */
  kill(run: SpawnedRun): Promise<void>;
}

/**
 * Human-in-the-loop gate. The parent tool call blocks here until the user
 * checks the subagent output and decides. Implementation will use the pi UI
 * (ctx.ui custom component / notification) from the api/ adapter.
 */
export interface ReviewGatePort {
  /**
   * Present the output to the user and resolve with their decision.
   * Invariants:
   *  - MUST be awaited before any output reaches the parent LLM,
   *  - user can inspect the live tmux pane while waiting,
   *  - abort/cancellation while awaiting -> reject-ish error at the boundary,
   *  - edit decisions carry the final text; domain does not re-validate it.
   */
  review(output: SubagentOutput): Promise<ReviewDecision>;
}
