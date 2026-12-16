/**
 * Config loading adapter: reads config.json next to the extension entry and
 * agents/*.md, validates at the boundary, and merges over the pure defaults
 * in domain/config.ts. The only I/O allowed for configuration.
 */
import type { SubagentConfig } from "../domain/config.js";

/**
 * Load and validate the full config. Hard failures (invalid config.json) throw
 * at registration time and are surfaced by the api/ boundary; per-agent
 * problems skip the agent with a warning instead of failing the load.
 */
export async function loadConfig(): Promise<SubagentConfig> {
  // TODO: implement. Steps & edge cases (see the TODO in domain/config.ts):
  //  - resolve the extension directory; config.json lives next to the entry;
  //  - config.json: strict parse — reject unknown keys / bad baseUrl / bad
  //    numbers; merge over defaultConfig();
  //  - agents/*.md via parseFrontmatter from @earendil-works/pi-coding-agent:
  //    frontmatter carries name / description / tools / model; the markdown
  //    body becomes the child's system prompt;
  //  - duplicate agent names: first wins, later ones warn; empty system prompt
  //    or model id outside the safe charset: skip the agent with a warning;
  //  - agent referencing `subagent` in its tools: recursion guard (skip + warn);
  //  - an empty task string is a per-call concern (api/tool.ts), not a load
  //    failure — do not reject it here.
  throw new Error("TODO: implement loadConfig (steps listed above)");
}
