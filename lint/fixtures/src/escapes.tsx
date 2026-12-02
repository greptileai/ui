// Ways app code has slipped past the preset. Each marked line must be flagged by the rule it names.
import { Dialog } from "@base-ui/react/dialog"; // expect: no-restricted-imports
import { createPortal } from "react-dom"; // expect: no-restricted-imports
import s from "./card.module.css"; // expect: no-restricted-imports
import "./theme.scss"; // expect: no-restricted-imports
import styled from "styled-components"; // expect: no-restricted-imports
import { createElement } from "react";

declare const save: () => void;
declare const open: boolean;
declare const someRole: string;
declare const someType: string;
declare const fields: object;
declare const styles: object;
declare const makeClasses: () => string;
declare const Card: (props: { bodyClasses: string }) => null;
const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");

// A typo and a class that reaches into children: the canary's probe in an app.
export const Probe = () => <div className="bg-blu-500 *:p-0" />; // expect: no-unknown-classes, no-restricted-classes

// 1. Class strings kept where the Tailwind rules don't look.
const row = "bg-blue-500 p-[3px]";
const tones = { ok: "text-success" };
const rowClass = () => "bg-surface-muted";
export const Variable = () => <div className={row} />; // expect: class-source
export const ObjectValue = () => <div className={tones.ok} />; // expect: class-source
export const Helper = () => <div className={rowClass()} />; // expect: class-source
export const CssModule = () => <div className={s.card} />; // expect: class-source
export const InsideCx = () => <div className={cx("p-2", row)} />; // expect: class-source
export const InsideTemplate = () => <div className={`p-2 ${row}`} />; // expect: class-source
export const Spread = () => <div {...{ className: row }} />; // expect: class-source
export const ClassProp = () => <Card bodyClasses={row} />; // expect: class-source
export const cardClasses = makeClasses(); // expect: class-source
export const Styled = styled.div;

// A class variable's name alone proves nothing: a parameter, a destructured value or a reassigned let can hold any string.
const labels = { ok: "bg-blue-500 p-[3px]" };
export const MappedParam = () => Object.values(labels).map((className) => <div key={className} className={className} />); // expect: class-source
export const MappedClasses = () => [labels].map((rowClasses) => <div key="row" className={rowClasses.ok} />); // expect: class-source
export const DestructuredProp = ({ className }: { className: string }) => <div className={className} />; // expect: class-source
export function DestructuredConst(props: { className: string }) {
  const { className } = props;
  return <div className={className} />; // expect: class-source
}
export function Reassigned({ wide }: { wide: boolean }) {
  let className = "p-2";
  if (wide) className = labels.ok;
  return <div className={cx("flex", className)} />; // expect: class-source
}

// 2. Restyling a component from outside.
export const Descendants = () => <Dialog.Root><div className="**:bg-danger" /></Dialog.Root>; // expect: no-restricted-classes
export const Children = () => <div className="*:p-8" />; // expect: no-restricted-classes
export const ImportantAfter = () => <div className="bg-danger!" />; // expect: no-restricted-classes
export const ImportantBefore = () => <div className="!bg-danger" />; // expect: no-restricted-classes
export const ImportantVariant = () => <div className="hover:!bg-danger" />; // expect: no-restricted-classes
export const DescendantVariant = () => <div className="[&_button]:p-0" />; // expect: no-restricted-classes
export const ChildVariant = () => <div className="hover:[&>svg]:size-6" />; // expect: no-restricted-classes
export const SiblingVariant = () => <div className="[&+p]:mt-0" />; // expect: no-restricted-classes
export const NestedVariant = () => <div className="[&_[data-slot=icon]]:hidden" />; // expect: no-restricted-classes
export const ThemeVariable = () => <div className="[--color-primary:red]" />; // expect: no-restricted-classes
export const ThemeVariableVariant = () => <div className="md:[--radius-md:0]" />; // expect: no-restricted-classes
export const ThemeAnimation = () => <div className="[--animate-spin:none]" />; // expect: no-restricted-classes

// 3. Inline styles.
export const InlineStyle = () => <div style={{ marginTop: 13 }} />; // expect: no-inline-style
export const InlineColor = () => <div style={{ color: "tomato" }} />; // expect: no-inline-style
export const StyleVariable = () => <div style={styles} />; // expect: no-inline-style

// 4. Hand-rolled widgets.
export const ClickableDiv = () => <div onClick={save} />; // expect: no-static-element-interactions, click-events-have-key-events
export const KeyedDiv = () => <div onClick={save} onKeyDown={save} tabIndex={0} />; // expect: no-static-element-interactions
export const ClickableItem = () => <li onClick={save} onKeyDown={save} />; // expect: no-noninteractive-element-interactions
export const PointerDiv = () => <div onPointerDown={save} />; // expect: no-static-element-interactions
export const BareInput = () => <input aria-label="Name" />; // expect: no-bare-input
export const TextInput = () => <input type="text" aria-label="Name" />; // expect: no-bare-input
export const FileInput = () => <input type="file" aria-label="Attachment" />; // expect: no-bare-input
export const InputTypeVariable = () => <input type={someType} aria-label="Name" />; // expect: no-bare-input
export const HiddenThenSpread = () => <input type="hidden" {...fields} />; // expect: no-bare-input
export const SpreadType = () => <input {...{ type: "checkbox" }} aria-label="Done" />; // expect: no-bare-input
export const CreatedInput = () => createElement("input", { type: "text" }); // expect: no-bare-input
export const BareSelect = () => <select aria-label="Plan" />; // expect: forbid-elements
export const BareTextarea = () => <textarea aria-label="Notes" />; // expect: forbid-elements
export const BareDialog = () => <dialog open />; // expect: forbid-elements
export const RoleLiteral = () => <div role="dialog" />; // expect: no-widget-roles
export const RoleExpression = () => <div role={"dialog"} />; // expect: no-widget-roles
export const RoleTemplate = () => <div role={`dialog`} />; // expect: no-widget-roles
export const RoleCondition = () => <div role={open ? "menu" : undefined} />; // expect: no-widget-roles
export const RoleButton = () => <div role="button" tabIndex={0} onClick={save} onKeyDown={save} />; // expect: no-widget-roles
export const RoleHidden = () => <div role="presentation" onClick={save} onKeyDown={save} />; // expect: no-widget-roles
export const RoleVariable = () => <div role={someRole} />; // expect: no-widget-roles
export const RoleSpread = () => <div {...{ role: "tooltip" }} />; // expect: no-widget-roles
export const Portal = () => createPortal(<p />, document.body);
export const Confirm = () => confirm("Delete?"); // expect: no-restricted-globals

// 5. Disable comments. The directive hides the next line from lint, so the canary flags the comment itself.
// oxlint-disable-next-line greptile-ui/class-source -- expect: disable-comment
export const Silenced = () => <div className={row} />;
// eslint-disable-next-line greptile-ui/no-bare-input -- expect: disable-comment
export const SilencedInput = () => <input aria-label="Name" />;
// @ts-ignore -- expect: disable-comment
// @ts-expect-error -- expect: disable-comment
// @ts-nocheck -- expect: disable-comment
