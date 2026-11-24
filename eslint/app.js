import { fileURLToPath } from "node:url";
import { behaviorRules, tokenRules } from "./rules.js";

const entryPoint = fileURLToPath(new URL("../src/tailwind.css", import.meta.url));

/**
 * Lint rules for apps that use @greptile/ui. Spread into your eslint.config.js.
 * `quarantine`: a glob where stand-ins for missing components may import @base-ui/react (token rules still apply).
 */
export default function greptileUi({ files = ["src/**/*.{ts,tsx}"], quarantine } = {}) {
  const configs = [tokenRules({ files, entryPoint, allowVarValues: false }), behaviorRules({ files, app: true })];
  if (quarantine) configs.push(behaviorRules({ files: [quarantine], app: true, allowBaseUi: true }));
  return configs;
}
