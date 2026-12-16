/**
 * Explicit domain error union. Ports and composition return these as values;
 * the api/ boundary is the only place that converts them into tool-call error
 * results (isError) for the LLM. Nothing in the domain throws these.
 */

// Canonical tag values. Each variant references its member via `typeof` so it
// keeps its own literal tag type; a shared union-typed `tag` field would
// collapse the discriminated union and break Extract-based narrowing.
export const SUBAGENT_ERROR_TAG = {
  tmux_unavailable: "tmux_unavailable",
  agent_unknown: "agent_unknown",
  spawn_failed: "spawn_failed",
  child_failed: "child_failed",
  timeout: "timeout",
  empty_result: "empty_result",
  review_rejected: "review_rejected",
  // Scaffold-phase only: remove (tag, union member, describeError case) once
  // the pipeline is implemented — it must never surface from real code.
  // unimplemented: "unimplemented",
} as const;

export type SubagentError =
  /** Not running inside tmux, or the tmux CLI is unavailable. */
  | { readonly tag: typeof SUBAGENT_ERROR_TAG.tmux_unavailable; readonly message: string }
  /** The requested agent name is not in the registry. */
  | { readonly tag: typeof SUBAGENT_ERROR_TAG.agent_unknown; readonly agentName: string }
  /** tmux refused to create the pane/window, or the child command failed to start. */
  | {
      readonly tag: typeof SUBAGENT_ERROR_TAG.spawn_failed;
      readonly runId: string;
      readonly message: string;
    }
  /** Child process exited non-zero. */
  | {
      readonly tag: typeof SUBAGENT_ERROR_TAG.child_failed;
      readonly runId: string;
      readonly exitCode: number | null;
    }
  /** Child did not finish within the configured timeout. */
  | {
      readonly tag: typeof SUBAGENT_ERROR_TAG.timeout;
      readonly runId: string;
      readonly timeoutMs: number;
    }
  /** Child finished but produced no text (empty output after trim). */
  | { readonly tag: typeof SUBAGENT_ERROR_TAG.empty_result; readonly runId: string }
  /** The user rejected the output at the review gate. */
  | {
      readonly tag: typeof SUBAGENT_ERROR_TAG.review_rejected;
      readonly runId: string;
      readonly reason: string;
    };
/** The subagent pipeline is scaffold-only and not implemented yet. */
// | { readonly tag: typeof SUBAGENT_ERROR_TAG.unimplemented };

// Handle exhaustively via matchSubagentError: the handler record below is keyed
// by the tag union, so a new variant is a compile error until it is handled.

export type SubagentErrorHandlers<R> = {
  [K in SubagentError["tag"]]: (err: Extract<SubagentError, { tag: K }>) => R;
};

export function matchSubagentError<R>(err: SubagentError, handlers: SubagentErrorHandlers<R>): R {
  // Single internal cast needed because TS does not correlate `err.tag` with `err` on indexed lookup
  return (handlers[err.tag] as (e: SubagentError) => R)(err);
}

/** Exhaustive mapping used by the api/ boundary to render errors for the LLM. */
export const describeError = (err: SubagentError): string =>
  matchSubagentError(err, {
    tmux_unavailable: (e) => `tmux unavailable: ${e.message}`,
    agent_unknown: (e) => `Unknown agent: ${e.agentName}`,
    spawn_failed: (e) => `Spawn failed (${e.runId}): ${e.message}`,
    child_failed: (e) => `Run ${e.runId} exited (${e.exitCode ?? "signal"})`,
    timeout: (e) => `Run ${e.runId} timed out after ${e.timeoutMs}ms`,
    empty_result: (e) => `Run ${e.runId} returned empty output`,
    review_rejected: (e) => `Run ${e.runId} rejected: ${e.reason}`,
    // unimplemented: () => "subagent pipeline not implemented yet (scaffold)",
  });
