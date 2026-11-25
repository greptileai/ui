// Rules oxlint doesn't have built in. Loaded as a JS plugin named "greptile-ui" (run oxlint with `bun --bun`
// so it can load TypeScript from node_modules).

type Context = { report(descriptor: { node: unknown; message: string }): void };
type Rule = { meta: { type: "problem" }; create(context: Context): Record<string, (node: never) => void> };
type Literal = { value: unknown };
type TemplateElement = { value: { raw: string } };
type JSXAttribute = { name?: { name?: string }; value?: { type: string; value?: unknown } | null };

const rawColor = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/;
const widgetRoles = new Set([
  "dialog", "alertdialog", "menu", "menuitem", "menubar", "listbox", "option", "tooltip",
  "tab", "tablist", "tabpanel", "combobox", "switch", "slider", "status", "alert",
]);

/** Colors come from tokens. A hex, rgb(), hsl() or oklch() string in code is a value that bypassed them. */
const noRawColors: Rule = {
  meta: { type: "problem" },
  create(context) {
    const check = (node: unknown, text: unknown) => {
      if (typeof text === "string" && rawColor.test(text)) {
        context.report({
          node,
          message: "Raw color. Colors come from tokens: use a semantic class such as text-danger or bg-surface-muted (see DESIGN.md).",
        });
      }
    };
    return {
      Literal: (node: Literal) => check(node, node.value),
      TemplateElement: (node: TemplateElement) => check(node, node.value.raw),
    };
  },
};

/** Widget roles mean hand-written interactive behavior; it comes from Base UI through library components. */
const noWidgetRoles: Rule = {
  meta: { type: "problem" },
  create(context) {
    return {
      JSXAttribute(node: JSXAttribute) {
        if (node.name?.name !== "role" || node.value?.type !== "Literal") return;
        if (widgetRoles.has(String(node.value.value))) {
          context.report({
            node,
            message: "Hand-written widget role. Interactive behavior comes from Base UI through @greptile/ui components.",
          });
        }
      },
    };
  },
};

export default {
  meta: { name: "greptile-ui" },
  rules: { "no-raw-colors": noRawColors, "no-widget-roles": noWidgetRoles },
};
