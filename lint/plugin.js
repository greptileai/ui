// Rules oxlint doesn't have built in. Loaded as a JS plugin named "greptile-ui".
const rawColor = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/;
const widgetRoles = new Set([
  "dialog", "alertdialog", "menu", "menuitem", "menubar", "listbox", "option", "tooltip",
  "tab", "tablist", "tabpanel", "combobox", "switch", "slider", "status", "alert",
]);

export default {
  meta: { name: "greptile-ui" },
  rules: {
    /** Colors come from tokens. A hex, rgb(), hsl() or oklch() string in code is a value that bypassed them. */
    "no-raw-colors": {
      meta: { type: "problem" },
      create(context) {
        const check = (node, text) => {
          if (typeof text === "string" && rawColor.test(text)) {
            context.report({
              node,
              message: "Raw color. Colors come from tokens: use a semantic class such as text-danger or bg-surface-muted (see DESIGN.md).",
            });
          }
        };
        return {
          Literal: (node) => check(node, node.value),
          TemplateElement: (node) => check(node, node.value.raw),
        };
      },
    },
    /** Widget roles mean hand-written interactive behavior; it comes from Base UI through library components. */
    "no-widget-roles": {
      meta: { type: "problem" },
      create(context) {
        return {
          JSXAttribute(node) {
            if (node.name?.name !== "role" || node.value?.type !== "Literal") return;
            if (widgetRoles.has(node.value.value)) {
              context.report({
                node,
                message: "Hand-written widget role. Interactive behavior comes from Base UI through @greptile/ui components.",
              });
            }
          },
        };
      },
    },
  },
};
