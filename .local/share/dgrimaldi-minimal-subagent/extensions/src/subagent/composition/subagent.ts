/**
 * Composition: pure orchestration over the ports. This is where the
 * "no automatic return" rule lives — the parent only ever sees a result
 * that passed through the review gate.
 */
import type { SubagentBackendPort } from "../api/tmux-backend.js";
import type { SubagentConfig } from "../domain/config.js";
import { SUBAGENT_ERROR_TAG } from "../domain/errors.js";
import type { PortResult, ReviewGatePort } from "../domain/port.js";
import type { SubagentRequest, SubagentResult } from "../domain/types.js";

export interface RunSubagentDeps {
  readonly config: SubagentConfig;
  readonly backend: SubagentBackendPort;
  readonly reviewGate: ReviewGatePort;
}

/**
 * Run one subagent end-to-end and produce the parent-visible result.
 *
 * TODO: implement. Invariants / edge cases:
 *  1. spawn failure (incl. tmux_unavailable) -> return that error; never throw.
 *  2. waitForOutput timeout -> kill the pane, then return timeout error.
 *  3. child_failed / empty_result -> kill the pane, return the error.
 *  4. HARD RULE: no output text leaves this function before
 *     reviewGate.review() resolves. There is no "auto-approve" path.
 *  5. approve -> { status: "approved", text: output.text }
 *     edit    -> { status: "edited",   text: decision.text }
 *     reject  -> review_rejected error carrying the user's reason.
 *  6. kill() the pane in a finally block on every exit path (best-effort).
 *  7. Concurrency cap (config.maxConcurrency) is enforced by the caller via
 *     a semaphore; this function assumes it already holds a slot.
 *  8. request.runId is unique per call (adapter-generated); same-runId
 *     collisions are a caller bug, not handled here.
 *  9. OPEN QUESTION (author decides): if reviewGate.review() rejects
 *     (UI abort while waiting), propagate so api/ catches it at the
 *     boundary, or map it to a typed error here?
 */
export async function runSubagent(
  deps: RunSubagentDeps,
  request: SubagentRequest,
): Promise<PortResult<SubagentResult>> {
  const spawned = await deps.backend.spawn(request);
  if (!spawned.ok) {
    switch (spawned.error.tag) {
      case SUBAGENT_ERROR_TAG["tmux_unavailable"]:
        return {
          ok: false,
          error: { tag: spawned.error.tag, message: spawned.error.message },
        };
      case SUBAGENT_ERROR_TAG["timeout"]:
        return {
          ok: false,
          error: {
            tag: spawned.error.tag,
            timeoutMs: spawned.error.timeoutMs,
            runId: spawned.error.runId,
          },
        };
      case SUBAGENT_ERROR_TAG["agent_unknown"]:
        return { ok: false, error: { tag: spawned.error.tag, agentName: spawned.error.agentName } };
      case SUBAGENT_ERROR_TAG["spawn_failed"]:
        return {
          ok: false,
          error: {
            tag: spawned.error.tag,
            runId: spawned.error.runId,
            message: spawned.error.message,
          },
        };
      case SUBAGENT_ERROR_TAG["empty_result"]:
        return { ok: false, error: { tag: spawned.error.tag, runId: spawned.error.runId } };
      case SUBAGENT_ERROR_TAG["review_rejected"]:
        return {
          ok: false,
          error: {
            tag: spawned.error.tag,
            runId: spawned.error.runId,
            reason: spawned.error.reason,
          },
        };
      case SUBAGENT_ERROR_TAG["child_failed"]:
      default:
        return {
          ok: false,
          error: {
            tag: spawned.error.tag,
            runId: spawned.error.runId,
            exitCode: spawned.error.exitCode,
          },
        };
    } // return { ok: true, value: spawned };
  }

  const status = deps.backend.waitForOutput(spawned.value);

  // Scaffold stub: typed error instead of a throw, so the never-throws contract
  // holds even before implementation. Replace with the port flow in the docstring.
  // return { ok: false, error: { tag: SUBAGENT_ERROR_TAG.unimplemented } };
  // return { ok: spawned.ok, value: undefined };
}
