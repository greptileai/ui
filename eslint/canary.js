// Fails when the token lint rules aren't actually running (for example, when Tailwind can't be resolved
// the plugin disables its rules with only a warning). Run from the project root, before `eslint .`.
import { ESLint } from "eslint";

const probe = 'export const Probe = () => <div className="bg-blue-500 p-[3px]" />;';
const [result] = await new ESLint().lintText(probe, { filePath: "src/__lint_canary__.tsx" });
const fired = new Set(result.messages.map((m) => m.ruleId));
const expected = ["better-tailwindcss/no-unknown-classes", "better-tailwindcss/no-restricted-classes"];
const missing = expected.filter((rule) => !fired.has(rule));
if (missing.length) {
  console.error(`Lint canary failed: ${missing.join(", ")} didn't fire on a known violation, so the token rules aren't running.`);
  console.error(result.messages.map((m) => `  ${m.message}`).join("\n"));
  process.exit(1);
}
console.log("lint canary: token rules are active");
