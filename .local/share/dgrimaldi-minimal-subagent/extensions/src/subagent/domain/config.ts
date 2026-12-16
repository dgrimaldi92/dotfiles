/**
 * Extension configuration. Defaults are pure; loading config.json is an I/O
 * concern handled by the adapter (api/tool.ts) which validates and merges.
 */
import type { AgentSpec } from "./types.js";

export interface SubagentConfig {
  readonly baseUrl: string;
  /** Max simultaneous subagent panes; calls past the cap queue. */
  readonly maxConcurrency: number;
  /** Per-run wall-clock budget before the child is killed with a timeout error. */
  readonly runTimeoutMs: number;
  /** Registered agents, keyed by name. Populated from agents/*.md by the adapter. */
  readonly agents: Readonly<Record<string, AgentSpec>>;
}

export const DEFAULT_MAX_CONCURRENCY = 4;
export const DEFAULT_RUN_TIMEOUT_MS = 600_000;

/**
 * TODO: pure defaults only. The adapter must:
 *  - read optional config.json next to the extension entry and validate it
 *    at the boundary (strict parse; reject unknown keys / bad baseUrl),
 *  - load agents/*.md (frontmatter: name, description, tools, model; body =
 *    system prompt) via parseFrontmatter from @earendil-works/pi-coding-agent,
 *  - edge cases: duplicate agent names (first wins, log a warning), empty
 *    task string, agent referencing `subagent` in tools (recursion guard).
 */
export function defaultConfig(): SubagentConfig {
  return {
    baseUrl: "http://127.0.0.1:8080/v1",
    maxConcurrency: DEFAULT_MAX_CONCURRENCY,
    runTimeoutMs: DEFAULT_RUN_TIMEOUT_MS,
    agents: {},
  };
}
