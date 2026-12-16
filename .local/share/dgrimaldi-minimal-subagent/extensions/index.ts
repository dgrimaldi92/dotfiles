/**
 * Extension entry point. Thin wiring only — everything lives under src/.
 * Structure inspired by dgrimaldi-web-search; tool semantics inspired by
 * amosblomqvist/pi-subagents; tmux pane spawning inspired by
 * goofansu/pi-subagent (backend/tmux/pane-spawner.ts).
 */
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

import { registerSubagentTool } from "./src/subagent/api/tool.js";

export default function (pi: ExtensionAPI): void {
  registerSubagentTool(pi);
}
