/**
 * Ports: the seams between pure domain orchestration and the outside world.
 * Implementations live in adapters (tmux pane spawner, pi UI review gate) and
 * are the only code allowed to do I/O. Domain code programs against these.
 */
import type { SubagentError } from "./errors.js";
import type { ReviewDecision, SubagentOutput } from "./types.js";

/** Success-or-typed-error return; composition never throws domain failures. */
export type PortResult<A> =
  | { readonly ok: true; readonly value: A }
  | { readonly ok: false; readonly error: SubagentError };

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
