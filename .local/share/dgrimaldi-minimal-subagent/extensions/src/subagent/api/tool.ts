/**
 * I/O boundary: registers the `subagent` tool with pi and adapts between
 * pi's tool-call world and the pure domain. All throwing conversions happen
 * here; the LLM only ever sees typed results or isError strings.
 */
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

import { defaultConfig, type SubagentConfig } from "../domain/config.js";
// Wiring targets for the TODO body: composition.runSubagent + domain describeError.

export function registerSubagentTool(pi: ExtensionAPI): void {
  const config: SubagentConfig = defaultConfig();

  pi.registerTool({
    name: "subagent",
    label: "Subagent",
    description:
      "Delegate a task to a specialized subagent running as a local llama.cpp model in its own tmux pane. " +
      "The subagent's output is shown to the user for review before it is returned.",
    parameters: Type.Object({
      agent: Type.String({ description: "Name of the registered agent to invoke" }),
      task: Type.String({ description: "Full task description (no inherited context)" }),
      cwd: Type.Optional(
        Type.String({ description: "Working directory for the subagent process" }),
      ),
    }),

    async execute(_toolCallId, params, signal, _onUpdate, _ctx) {
      // TODO: implement the adapter body. Steps & edge cases:
      //  1. Resolve params.agent in config.agents; unknown -> isError describeError(agent_unknown).
      //  2. Generate runId (crypto.randomUUID()); build SubagentRequest.
      //  3. Acquire a concurrency semaphore slot (config.maxConcurrency) before calling
      //     runSubagent; release in finally. Parallel tool calls in one turn queue here.
      //  4. Build adapters: TmuxBackendPort (tmux new-window + `pi -p` child pointed at
      //     config.llamacpp.baseUrl via provider env/flags) and ReviewGatePort backed by
      //     _ctx.ui (show the output + the live pane id; approve / edit / reject buttons
      //     or equivalent). Wire both into composition.runSubagent.
      //  5. Map PortResult: ok -> text content block (status approved/edited);
      //     error -> { content: [{ type: "text", text: describeError(err) }], isError: true }.
      //  6. Catch unexpected throws here (boundary), never let them escape to pi.
      //  7. Honor `signal`: abort must kill the tmux pane and cancel the review wait.
      //  8. TODO: load config.json + agents/*.md at registration time (see domain/config.ts).
      void params;
      void signal;
      void config;
      throw new Error("TODO: implement subagent tool execute (see steps above)");
    },
  });
}
