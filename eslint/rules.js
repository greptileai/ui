import betterTailwind from "eslint-plugin-better-tailwindcss";

const headless = [
  "radix-ui",
  "@radix-ui/*",
  "@headlessui/*",
  "react-aria",
  "react-aria-components",
  "@ark-ui/*",
  "@floating-ui/*",
  "@reach/*",
];

const rawColor = "Raw color. Colors come from tokens: use a semantic class such as text-danger or bg-surface-muted (see DESIGN.md).";

/** Only token classes: no unknown classes, no arbitrary values, no raw colors. */
export function tokenRules({ files, entryPoint, allowVarValues }) {
  const parens = allowVarValues
    ? {
        pattern: "\\((?!--[a-z0-9-]+\\)$)",
        message: "Only a bare CSS variable may go in parentheses, such as translate-x-(--drawer-swipe-movement-x). Use a token class instead.",
      }
    : {
        pattern: "\\(",
        message: "Arbitrary values aren't allowed. Use a token class (see DESIGN.md). If none fits, that's a gap to report, not a value to hard-code.",
      };
  return {
    files,
    plugins: { "better-tailwindcss": betterTailwind },
    settings: {
      "better-tailwindcss": {
        entryPoint,
        selectors: {
          extends: [{ kind: "variable", name: "^.*Classes$", match: [{ type: "strings" }, { type: "objectValues" }] }],
        },
      },
    },
    rules: {
      "better-tailwindcss/no-unknown-classes": "error",
      "better-tailwindcss/no-conflicting-classes": "error",
      "better-tailwindcss/no-restricted-classes": [
        "error",
        {
          restrict: [
            {
              pattern: "\\[",
              message: "Arbitrary values aren't allowed. Use a token class (see DESIGN.md). If none fits, that's a gap to report, not a value to hard-code.",
            },
            parens,
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        { selector: "Literal[value=/#[0-9a-fA-F]{3,8}\\b/]", message: rawColor },
        { selector: "TemplateElement[value.raw=/#[0-9a-fA-F]{3,8}\\b/]", message: rawColor },
        { selector: "Literal[value=/\\b(rgba?|hsla?|oklch|oklab)\\(/]", message: rawColor },
        {
          selector:
            "JSXAttribute[name.name='role'][value.value=/^(dialog|alertdialog|menu|menuitem|menubar|listbox|option|tooltip|tab|tablist|tabpanel|combobox|switch|slider|status|alert)$/]",
          message: "Hand-written widget role. Interactive behavior comes from Base UI through @greptile/ui components.",
        },
      ],
    },
  };
}

/** Behavior only from Base UI. Apps may not import Base UI directly either, unless `allowBaseUi`. */
export function behaviorRules({ files, app, allowBaseUi = false }) {
  const patterns = [{ group: headless, message: "Behavior comes from Base UI. Don't add another headless library." }];
  if (app && !allowBaseUi) {
    patterns.push({
      group: ["@base-ui/react", "@base-ui/react/*"],
      message: "Apps use @greptile/ui, not Base UI directly. If @greptile/ui has nothing that fits, record a gap (see the use-greptile-ui skill).",
    });
  }
  return {
    files,
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [{ name: "react-dom", importNames: ["createPortal"], message: "Portals come from @greptile/ui overlays." }],
          patterns,
        },
      ],
      "no-restricted-globals": [
        "error",
        { name: "confirm", message: "Use AlertDialog from @greptile/ui." },
        { name: "alert", message: "Use @greptile/ui components, not browser dialogs." },
        { name: "prompt", message: "Use Dialog from @greptile/ui." },
      ],
      "no-restricted-properties": [
        "error",
        { object: "window", property: "confirm", message: "Use AlertDialog from @greptile/ui." },
        { object: "window", property: "alert", message: "Use @greptile/ui components, not browser dialogs." },
        { object: "window", property: "prompt", message: "Use Dialog from @greptile/ui." },
      ],
    },
  };
}
