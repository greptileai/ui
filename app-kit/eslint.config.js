import greptileUi from "@greptile/ui/eslint";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  { ignores: ["dist", "node_modules", ".see"] },
  tseslint.configs.recommended,
  // Token-only classes, no arbitrary values, no other headless libraries.
  // Stand-ins for missing components may import Base UI, but only in src/ui-local/.
  greptileUi({ quarantine: "src/ui-local/**" }),
);
