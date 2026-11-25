// Rules oxlint doesn't have built in. Loaded as a JS plugin named "greptile-ui" (run oxlint with `bun --bun`
// so it can load TypeScript from node_modules).

/** The ESTree fields these rules read. oxlint's AST is ESTree-shaped, with parent links. */
type Node = {
  type: string;
  parent: Node | null;
  name?: string | Node;
  value?: unknown;
  key?: Node;
  computed?: boolean;
  id?: Node;
  init?: Node | null;
  expression?: Node;
  argument?: Node;
  arguments?: Node[];
  callee?: Node;
  object?: Node;
  property?: Node;
  operator?: string;
  left?: Node;
  right?: Node;
  consequent?: Node;
  alternate?: Node;
  quasis?: Node[];
  expressions?: Node[];
  properties?: Node[];
  elements?: (Node | null)[];
  attributes?: Node[];
  body?: Node;
  kind?: string;
};
/** The parts of oxlint's ESLint-compatible scope analysis these rules read. */
type Scope = {
  upper: Scope | null;
  set: Map<string, { defs: { type: string; node: Node; parent: Node | null }[] }>;
};
type Context = {
  options: unknown[];
  sourceCode: { getScope(node: Node): Scope };
  report(descriptor: { node: Node; message: string }): void;
};
type Rule = {
  meta: { type: "problem"; schema: unknown[] };
  create(context: Context): Record<string, (node: Node) => void>;
};

/** TypeScript wrappers that don't change the value: `x as const`, `x satisfies T`, `x!`. */
const transparent = new Set(["TSAsExpression", "TSSatisfiesExpression", "TSNonNullExpression", "TSTypeAssertion", "ParenthesizedExpression"]);
const unwrap = (node: Node): Node => (transparent.has(node.type) && node.expression ? unwrap(node.expression) : node);

const keyName = (key: Node | undefined): string | undefined => {
  if (key?.type === "Identifier" || key?.type === "JSXIdentifier") return key.name as string;
  if (key?.type === "Literal" && typeof key.value === "string") return key.value;
  return undefined;
};

/**
 * The props written on a JSX element, including ones in an object literal spread into it (`{...{ role: "dialog" }}`).
 * `value` is the expression, or undefined for a bare boolean attribute.
 */
function jsxProps(element: Node): { name: string; value: Node | undefined; node: Node }[] {
  const props: { name: string; value: Node | undefined; node: Node }[] = [];
  for (const attribute of element.attributes ?? []) {
    if (attribute.type === "JSXAttribute") {
      const name = keyName(attribute.name as Node);
      let value = (attribute.value as Node | null) ?? undefined;
      if (value?.type === "JSXExpressionContainer") value = value.expression;
      if (name && value?.type !== "JSXEmptyExpression") props.push({ name, value, node: attribute });
    } else if (attribute.type === "JSXSpreadAttribute" && attribute.argument) {
      const spread = unwrap(attribute.argument);
      for (const property of spread.type === "ObjectExpression" ? (spread.properties ?? []) : []) {
        const name = property.type === "Property" && !property.computed ? keyName(property.key) : undefined;
        if (name) props.push({ name, value: property.value as Node, node: property });
      }
    }
  }
  return props;
}

/** Every string an expression can evaluate to, if they're all written in place; undefined if any isn't. */
function staticStrings(node: Node | undefined): string[] | undefined {
  if (!node) return [];
  node = unwrap(node);
  if (node.type === "Literal") return typeof node.value === "string" ? [node.value] : [];
  if (node.type === "Identifier" && node.name === "undefined") return [];
  if (node.type === "TemplateLiteral" && !node.expressions?.length) {
    return [String((node.quasis?.[0]?.value as { cooked?: string } | undefined)?.cooked ?? "")];
  }
  const parts =
    node.type === "ConditionalExpression"
      ? [node.consequent, node.alternate]
      : node.type === "LogicalExpression"
        ? [node.operator === "&&" ? undefined : node.left, node.right]
        : undefined;
  if (!parts) return undefined;
  const strings = parts.map(staticStrings);
  return strings.every(Boolean) ? strings.flat() as string[] : undefined;
}

// --- class-source -------------------------------------------------------------------------------------------

/** Names the Tailwind plugin lints wherever they're declared: `*Classes` (from our settings) and `className(s)`. */
const classVariable = /^(?:classNames?|\w*Classes)$/;
const classHelpers = new Set(["cx", "cn", "clsx"]);

const rootObject = (node: Node): Node => (node.type === "MemberExpression" && node.object ? rootObject(unwrap(node.object)) : node);

/**
 * The initializer of the `const` an identifier names, or undefined when it names anything else: a parameter, a
 * destructured value, a `let` or `var` that may be reassigned, an import. Only a `const` written in place is linted.
 */
function constInit(context: Context, identifier: Node): Node | undefined {
  for (let scope: Scope | null = context.sourceCode.getScope(identifier); scope; scope = scope.upper) {
    const variable = scope.set.get(identifier.name as string);
    if (!variable) continue;
    const [def] = variable.defs;
    const declarator = def?.node;
    const destructured = declarator?.id?.type !== "Identifier";
    if (variable.defs.length !== 1 || def.type !== "Variable" || destructured || def.parent?.kind !== "const") return undefined;
    return declarator.init ?? undefined;
  }
  return undefined;
}

/** Checks whether classes reach className only from places the Tailwind rules lint. */
function classChecks(context: Context) {
  /** Names already being followed, so `const aClasses = bClasses; const bClasses = aClasses` ends. */
  const following = new Set<string>();

  /** Whether an identifier named like a class variable is a `const` whose initializer is itself a class table. */
  function isClassConst(identifier: Node): boolean {
    const name = identifier.name as string;
    const init = following.has(name) ? undefined : constInit(context, identifier);
    if (!init) return false;
    following.add(name);
    try {
      return isClassTable(init);
    } finally {
      following.delete(name);
    }
  }

  /** Whether every class an expression can produce is written somewhere the Tailwind rules lint it. */
  function isClassSource(node: Node | null | undefined, inHelper = false): boolean {
    if (!node) return true;
    node = unwrap(node);
    switch (node.type) {
      case "Literal":
        return true;
      case "TemplateLiteral":
        return (node.expressions ?? []).every((expression) => isClassSource(expression, inHelper));
      case "Identifier":
        return node.name === "undefined" || (classVariable.test(node.name as string) && isClassConst(node));
      case "MemberExpression": {
        const root = rootObject(node);
        return root.type === "Identifier" && (root.name as string).endsWith("Classes") && isClassConst(root);
      }
      case "CallExpression":
        return (
          node.callee?.type === "Identifier" &&
          classHelpers.has(node.callee.name as string) &&
          (node.arguments ?? []).every((argument) => isClassSource(argument, true))
        );
      case "ConditionalExpression":
        return isClassSource(node.consequent, inHelper) && isClassSource(node.alternate, inHelper);
      case "LogicalExpression":
        return (node.operator === "&&" || isClassSource(node.left, inHelper)) && isClassSource(node.right, inHelper);
      case "ArrowFunctionExpression":
        // Base UI's `className={(state) => ...}`.
        return node.body?.type !== "BlockStatement" && isClassSource(node.body, inHelper);
      case "ArrayExpression":
        return inHelper && (node.elements ?? []).every((element) => isClassSource(element, true));
      case "ObjectExpression":
        // clsx's `{ "bg-surface-muted": selected }`: the keys are the classes.
        return inHelper && (node.properties ?? []).every((p) => p.type === "Property" && !p.computed && keyName(p.key) !== undefined);
      default:
        return false;
    }
  }

  /** What a class variable may hold: strings written in place, or objects of them. */
  function isClassTable(node: Node | null | undefined): boolean {
    if (!node) return false;
    node = unwrap(node);
    if (node.type === "ObjectExpression") {
      return (node.properties ?? []).every((p) => p.type === "Property" && !p.computed && isClassTable(p.value as Node));
    }
    return isClassSource(node);
  }

  return { isClassSource, isClassTable };
}

const classSourceMessage =
  "Lint can't see these classes. Write className as a string, a template, cx(...), cn(...) or clsx(...) of those, a `const className` or `const ...Classes` declared in place, or a lookup into a `...Classes` object such as `rowClasses[state]`. A parameter or destructured value doesn't count, whatever its name: lint never saw what it holds. Move classes kept in another variable, helper or CSS module into one of those forms.";

/** Class strings kept anywhere else (a plain variable, a helper's return value, `styles.card`) skip the token rules. */
const classSource: Rule = {
  meta: { type: "problem", schema: [] },
  create(context) {
    const { isClassSource, isClassTable } = classChecks(context);
    return {
      JSXOpeningElement(element) {
        for (const prop of jsxProps(element)) {
          if (prop.name === "className") {
            if (prop.value && !isClassSource(prop.value)) context.report({ node: prop.node, message: classSourceMessage });
          } else if (classVariable.test(prop.name)) {
            context.report({
              node: prop.node,
              message: `Pass classes only through className, where lint checks them, not through \`${prop.name}\`. Library components take no classes: use their props, such as variant or size.`,
            });
          }
        }
      },
      VariableDeclarator(node) {
        const name = node.id?.type === "Identifier" ? (node.id.name as string) : "";
        if (classVariable.test(name) && node.init && !isClassTable(node.init)) {
          context.report({
            node,
            message: `\`${name}\` must hold classes written in place, so lint can check them: a string, a template, an object of strings, or cx(...). Don't compute it from a function or another variable.`,
          });
        }
      },
    };
  },
};

// --- no-inline-style ----------------------------------------------------------------------------------------

/** Inline styles bypass tokens. The one exception: setting CSS custom properties that classes read. */
const noInlineStyle: Rule = {
  meta: { type: "problem", schema: [] },
  create(context) {
    return {
      JSXOpeningElement(element) {
        for (const prop of jsxProps(element)) {
          if (prop.name !== "style") continue;
          const value = prop.value && unwrap(prop.value);
          if (value?.type !== "ObjectExpression") {
            context.report({
              node: prop.node,
              message:
                'Inline styles aren\'t allowed. Use token classes (see @greptile/ui\'s src/theme.css) or a component prop. A style object written in place may set only CSS custom properties, such as style={{ "--progress": "40%" }}.',
            });
            continue;
          }
          for (const property of value.properties ?? []) {
            const key = property.type === "Property" && !property.computed ? keyName(property.key) : undefined;
            if (!key?.startsWith("--")) {
              context.report({
                node: property,
                message: `Inline style${key ? ` \`${key}\`` : ""} isn't allowed. Use a token class (see @greptile/ui's src/theme.css); a style object may set only CSS custom properties such as "--progress".`,
              });
            }
          }
        }
      },
    };
  },
};

// --- no-raw-colors ------------------------------------------------------------------------------------------

/** Color functions are colors in any string. */
const colorFunction =
  /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(\s*(?:[\d.+-]|var\(|from\b|none\b)|\bcolor\(\s*(?:from\b|srgb|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|--)|\bcolor-mix\(/i;
/** A whole string that's a CSS hex color. Only a color in a color context: "#feed" is also a fragment link. */
const hexColor = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const namedColors = new Set(
  (
    "aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue " +
    "chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey " +
    "darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray " +
    "darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen " +
    "fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki " +
    "lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen " +
    "lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime " +
    "limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue " +
    "mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive " +
    "olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum " +
    "powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue " +
    "slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke " +
    "yellow yellowgreen"
  ).split(" "),
);
/** JSX attributes whose value is a color. */
const colorAttributes = new Set([
  "fill", "stroke", "color", "stopColor", "stop-color", "floodColor", "flood-color", "lightingColor", "lighting-color", "bgcolor",
]);
/** Object keys whose value is a color: `color`, `fill`, `background`, `backgroundColor`, `"border-top-color"`. */
const colorKey = /^(?:fill|stroke|background)$|colou?r$/i;

/** Whether a string sits where it's used as a color: a color attribute, a color property, or anywhere in `style`. */
function inColorContext(node: Node): boolean {
  let child = node;
  for (let parent = node.parent; parent; child = parent, parent = parent.parent) {
    if (parent.type === "JSXAttribute") {
      const name = keyName(parent.name as Node) ?? "";
      return name === "style" || colorAttributes.has(name);
    }
    if (parent.type === "Property") {
      if (parent.key === child) return false;
      if (colorKey.test(keyName(parent.key) ?? "")) return true;
      continue;
    }
    const passesValueThrough =
      transparent.has(parent.type) ||
      parent.type === "JSXExpressionContainer" ||
      parent.type === "TemplateLiteral" ||
      parent.type === "ConditionalExpression" ||
      parent.type === "LogicalExpression" ||
      parent.type === "ObjectExpression";
    if (!passesValueThrough) return false;
  }
  return false;
}

const rawColorMessage =
  "Raw color. Colors come from tokens: use a semantic class such as text-danger or bg-surface-muted (see @greptile/ui's src/theme.css), and for SVG use fill-current or stroke-current with a text-* class.";

/** Colors come from tokens. A color function anywhere, or a hex or named color used as a color, bypassed them. */
const noRawColors: Rule = {
  meta: { type: "problem", schema: [] },
  create(context) {
    const check = (node: Node, text: string, whole: boolean) => {
      const colorValue = whole && (hexColor.test(text.trim()) || namedColors.has(text.trim().toLowerCase()));
      if (colorFunction.test(text) || (colorValue && inColorContext(node))) {
        context.report({ node, message: rawColorMessage });
      }
    };
    return {
      Literal(node) {
        if (typeof node.value === "string") check(node, node.value, true);
      },
      TemplateLiteral(node) {
        const quasis = node.quasis ?? [];
        quasis.forEach((quasi) => {
          const text = (quasi.value as { raw: string }).raw;
          check(quasis.length === 1 ? node : quasi, text, quasis.length === 1);
        });
      },
    };
  },
};

// --- no-widget-roles ----------------------------------------------------------------------------------------

/** Widget roles mean hand-written interactive behavior. Each maps to what to use instead. */
const stopgap = "@greptile/ui has no component for it yet: build a stand-in from Base UI in the app's ui-local/ folder and record it in ui-gaps.md.";
const widgetRoles: Record<string, string> = {
  dialog: "Use Dialog or Drawer from @greptile/ui.",
  alertdialog: "Use AlertDialog or ConfirmDialog from @greptile/ui.",
  ...Object.fromEntries(["menu", "menubar", "menuitem", "menuitemcheckbox", "menuitemradio"].map((role) => [role, "Use Menu from @greptile/ui."])),
  ...Object.fromEntries(["listbox", "option", "combobox"].map((role) => [role, "Use Select from @greptile/ui."])),
  tooltip: "Use Tooltip from @greptile/ui.",
  ...Object.fromEntries(["tab", "tablist", "tabpanel"].map((role) => [role, "Use Tabs from @greptile/ui."])),
  switch: "Use Switch from @greptile/ui.",
  checkbox: "Use Checkbox from @greptile/ui.",
  button: "Use Button from @greptile/ui, or a plain <button> for a clickable row.",
  link: "Use an <a href>.",
  textbox: "Use Field.Input or Field.Textarea from @greptile/ui.",
  searchbox: "Use Field.Input from @greptile/ui.",
  status: "Use Alert with `live` from @greptile/ui.",
  alert: "Use Alert with `live` from @greptile/ui.",
  ...Object.fromEntries(
    ["slider", "radio", "radiogroup", "spinbutton", "scrollbar", "tree", "treeitem", "treegrid", "grid", "gridcell", "toolbar"].map(
      (role) => [role, stopgap],
    ),
  ),
};
/** Roles that hide an element's semantics; on an element with event handlers they hide a hand-written widget. */
const hidingRoles = new Set(["presentation", "none"]);

const noWidgetRoles: Rule = {
  meta: {
    type: "problem",
    schema: [{ type: "object", properties: { allow: { type: "array", items: { type: "string" } } }, additionalProperties: false }],
  },
  create(context) {
    const allow = new Set((context.options[0] as { allow?: string[] } | undefined)?.allow ?? []);
    return {
      JSXOpeningElement(element) {
        const props = jsxProps(element);
        const hasHandlers = props.some((prop) => /^on[A-Z]/.test(prop.name));
        for (const prop of props) {
          if (prop.name !== "role") continue;
          const values = staticStrings(prop.value);
          if (!values) {
            context.report({
              node: prop.node,
              message: "Write role as a string, or a condition between strings, so lint can check it.",
            });
            continue;
          }
          for (const role of values.flatMap((value) => value.trim().split(/\s+/))) {
            if (Object.hasOwn(widgetRoles, role) && !allow.has(role)) {
              context.report({ node: prop.node, message: `Hand-written role="${role}". ${widgetRoles[role]}` });
            } else if (hidingRoles.has(role) && hasHandlers) {
              context.report({
                node: prop.node,
                message: `role="${role}" on an element with event handlers hides a hand-written widget. Use Button, or a plain <button> for a clickable row.`,
              });
            }
          }
        }
      },
    };
  },
};

// --- no-bare-input ------------------------------------------------------------------------------------------

const inputMessages = {
  file: "@greptile/ui has no file input yet: build one in the app's ui-local/ folder (src/ui-local/, or ui-local/ in an app without src/) and record it in ui-gaps.md.",
  other:
    'Use Field.Input for text, Checkbox or Switch for on/off, or Select for a choice, from @greptile/ui. A bare <input> may only be type="hidden".',
};

/**
 * The `type` an input ends up with: the last one written wins, and a spread may replace it. Undefined when lint can't
 * tell, such as after `{...props}` or for `type={kind}`.
 */
function inputTypes(sources: { name: string | undefined; value: Node | undefined; spread?: Node }[]): string[] | undefined {
  let types: string[] | undefined = [];
  for (const source of sources) {
    if (source.spread) {
      const spread = unwrap(source.spread);
      if (spread.type !== "ObjectExpression") types = undefined;
      else for (const property of spread.properties ?? []) {
        if (property.type !== "Property" || property.computed) types = undefined;
        else if (keyName(property.key) === "type") types = staticStrings(property.value as Node);
      }
    } else if (source.name === "type") {
      types = source.value ? staticStrings(source.value) : undefined;
    }
  }
  return types;
}

/**
 * A bare <input> re-creates a library control. Only `type="hidden"` is allowed, plus the types in `allow`
 * (the stand-in folder allows `file`, which the library doesn't have yet).
 */
const noBareInput: Rule = {
  meta: {
    type: "problem",
    schema: [{ type: "object", properties: { allow: { type: "array", items: { type: "string" } } }, additionalProperties: false }],
  },
  create(context) {
    const allow = new Set(["hidden", ...((context.options[0] as { allow?: string[] } | undefined)?.allow ?? [])]);
    const check = (node: Node, types: string[] | undefined) => {
      const written = types?.map((type) => type.trim().toLowerCase());
      if (written?.length && written.every((type) => allow.has(type))) return;
      context.report({ node, message: written?.length && written.every((type) => type === "file") ? inputMessages.file : inputMessages.other });
    };
    return {
      JSXOpeningElement(element) {
        const name = element.name as Node | undefined;
        if (name?.type !== "JSXIdentifier" || name.name !== "input") return;
        const sources = (element.attributes ?? []).map((attribute) => {
          if (attribute.type === "JSXSpreadAttribute") return { name: undefined, value: undefined, spread: attribute.argument };
          let value = (attribute.value as Node | null) ?? undefined;
          if (value?.type === "JSXExpressionContainer") value = value.expression;
          return { name: keyName(attribute.name as Node), value };
        });
        check(element, inputTypes(sources));
      },
      // createElement("input", { type: "text" }), as react/forbid-elements also checks.
      CallExpression(node) {
        const callee = node.callee && unwrap(node.callee);
        const name = callee?.type === "MemberExpression" ? keyName(callee.property) : callee?.type === "Identifier" ? (callee.name as string) : undefined;
        const [tag, props] = node.arguments ?? [];
        if (name !== "createElement" || tag?.type !== "Literal" || tag.value !== "input") return;
        check(node, props ? inputTypes([{ name: undefined, value: undefined, spread: props }]) : []);
      },
    };
  },
};

export default {
  meta: { name: "greptile-ui" },
  rules: {
    "class-source": classSource,
    "no-bare-input": noBareInput,
    "no-inline-style": noInlineStyle,
    "no-raw-colors": noRawColors,
    "no-widget-roles": noWidgetRoles,
  },
};
