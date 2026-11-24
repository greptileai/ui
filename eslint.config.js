import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import { behaviorRules, tokenRules } from "./eslint/rules.js";

const files = ["src/**/*.{ts,tsx}"];

export default defineConfig(
  { ignores: ["node_modules", ".api-tmp", "api", ".see", "app-kit"] },
  tseslint.configs.recommended,
  tokenRules({ files, entryPoint: "src/tailwind.css", allowVarValues: true }),
  behaviorRules({ files, app: false }),
  { files: ["scripts/**"], rules: { "@typescript-eslint/no-explicit-any": "off" } },
);
