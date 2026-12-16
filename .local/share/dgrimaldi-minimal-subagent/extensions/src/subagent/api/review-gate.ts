/**
 * pi UI adapter for ReviewGatePort. Built per tool call from the execute()
 * context so the gate can present the captured output and block until the
 * human decides — no output leaves runSubagent before this resolves.
 */
import type { ExtensionToolContext } from "@earendil-works/pi-coding-agent";

import type { ReviewGatePort } from "../domain/port.js";
import type { ReviewDecision, SubagentOutput } from "../domain/types.js";

/** Create the gate for one tool call; `ctx` provides the pi UI (select/editor). */
export function createReviewGate(ctx: ExtensionToolContext): ReviewGatePort {
  void ctx;
  return {
    async review(output: SubagentOutput): Promise<ReviewDecision> {
      void output;
      // TODO: implement. Invariants / edge cases:
      //  - MUST resolve before any output text reaches the parent LLM (no
      //    auto-approve path exists anywhere);
      //  - show the captured text plus the live pane id (ctx.ui.select /
      //    ctx.ui.custom) so the user can inspect the child while waiting;
      //  - approve -> { kind: "approve" }; edit -> editor prefilled with the
      //    captured text, { kind: "edit", text } (the domain does not
      //    re-validate it); reject -> { kind: "reject", reason };
      //  - cancelling the prompt maps to review_rejected; abort/cancellation
      //    while awaiting -> reject-ish error at the api/ boundary (whether
      //    composition maps it to a typed error first is open question #9 in
      //    composition/subagent.ts — author decides);
      //  - the port has no typed-error channel, so failures surface as throws
      //    caught at the api/ boundary — this is the one adapter method where
      //    throwing is the documented contract.
      throw new Error("TODO: implement review gate (ctx.ui select/editor flow)");
    },
  };
}
