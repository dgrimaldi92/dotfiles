/**
 * Permission Gate Extension
 *
 * Prompts for confirmation before the agent installs third-party packages
 * or clones remote repositories. Review each command and approve/deny.
 * In non-interactive modes (no UI), risky commands are blocked by default.
 *
 * To tune the rules, edit the patterns below.
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

interface GateRule {
  label: string;
  pattern: RegExp;
}

const rules: GateRule[] = [
  // npm / yarn / pnpm / bun installs (but not `npm ls`, `npm run`, etc.)
  {
    label: "npm/yarn/pnpm/bun install",
    pattern:
      /\b(?:npm|pnpm|yarn|bun)\s+(?:(?:--)?(?:global|g|--global)\s+)?(?:i|install|add|update|up)\b/i,
  },
  // Python installs
  {
    label: "pip/uv install",
    pattern: /\b(?:pip3?|uv)\s+(?:--?\S+\s+)*(?:install|add|tool\s+install|sync|self\s+update)\b/i,
  },
  // Git fetching remote code
  {
    label: "git clone/fetch/pull/submodule",
    pattern: /\bgit\s+(?:--?\S+\s+)*(?:clone|fetch|pull|submodule)\b/i,
  },
  // Download-and-run
  {
    label: "curl/wget piped to shell or downloader",
    pattern: /\b(?:curl|wget)\b[^|;&]*\|\s*(?:ba)?sh\b/i,
  },
  { label: "download then execute", pattern: /\b(?:curl|wget)\b[^|;&]*(?:-o|-O)\b/i },
  // Pi package installs
  { label: "pi install", pattern: /\bpi\s+(?:install|update|upgrade)\b/i },
  // System package managers
  {
    label: "system package manager",
    pattern: /\b(?:pacman|yay)\s+(?:--?\S+\s+)*(?:install|add|remove|upgrade|update)\b/i,
  },
  // Cargo/go/rubygems/composer
  {
    label: "cargo/go/gem/composer install",
    pattern:
      /\b(?:cargo\s+(?:install|add)|go\s+(?:install|get)|gem\s+install|composer\s+require)\b/i,
  },
  // Other common one-shot installers
  {
    label: "generic installer script",
    pattern: /\b(?:npx\s+(?:--yes|-y)\s+|python\d?\s+-m\s+pip\s+install|sh\s+<\(|bash\s+<\()/i,
  },
];

function matchRule(command: string): GateRule | undefined {
  return rules.find((r) => r.pattern.test(command));
}

export default function (pi: ExtensionAPI) {
  pi.on("tool_call", async (event, ctx) => {
    if (event.toolName !== "bash" && event.toolName !== "powershell") return undefined;

    const input = event.input as { command?: unknown };
    if (typeof input.command !== "string") return undefined;

    const command = input.command;
    const rule = matchRule(command);
    if (!rule) return undefined;

    if (!ctx.hasUI) {
      // Fail-safe: no way to ask, so block.
      return {
        block: true,
        terminate: false,
        reason: `Blocked by permission-gate: third-party install not allowed in non-interactive mode (${rule.label}). Command: ${command}`,
      };
    }

    const choice = await ctx.ui.select(
      `⚠️  ${rule.label}\n\n  ${command}\n\nAllow this command to run?`,
      ["Yes, allow once", "No, block"],
    );

    if (choice !== "Yes, allow once") {
      return {
        block: true,
        terminate: false,
        reason: `Blocked by user via permission-gate (${rule.label}). Do not retry this or work around it; ask the user to run it manually if needed. Command: ${command}`,
      };
    }

    return undefined;
  });
}

