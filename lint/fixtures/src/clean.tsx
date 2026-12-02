// Code the app preset must accept. Any diagnostic here is a false positive.
import { Button, Field } from "@greptile/ui";
import type { ReactNode } from "react";

const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");

const rowClasses = {
  base: "flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-body text-ink transition-colors hover:bg-surface-muted",
  selected: "bg-surface-pressed",
} as const;
const iconClasses = { open: "rotate-180", closed: "rotate-0" } as const;

/** A clickable row is a <button>, not a div with onClick. */
export function Row({ label, selected, onSelect }: { label: ReactNode; selected: boolean; onSelect: () => void }) {
  return (
    <button type="button" className={cx(rowClasses.base, selected && rowClasses.selected)} onClick={onSelect}>
      {label}
    </button>
  );
}

/** A style may set CSS custom properties. */
export function Progress({ percent }: { percent: number }) {
  return <div className="h-2 w-full rounded-full bg-surface-muted" style={{ "--progress": `${percent}%` }} />;
}

export function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" className={cx("size-4", open ? iconClasses.open : iconClasses.closed)}>
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

/** Fragment links, invoice numbers and issue references aren't colors. */
export function Links({ visible }: { visible: boolean }) {
  return (
    <nav aria-label="Shortcuts" className="group/nav flex flex-col gap-2">
      <a href="#feed" className="text-ink group-hover/nav:text-ink-muted">Skip to feed</a>
      <a href="#main" className={visible ? "opacity-100" : "opacity-0"}>Main</a>
      <p title="Invoice #1024" className="w-1/2 border-2 z-10">Fixes #123</p>
      <p className={`text-caption ${visible ? "text-ink" : "text-ink-muted"}`}>{"#feed"}</p>
    </nav>
  );
}

/** A class variable is fine when it's a const written in place: lint checks its classes where it's declared. */
export function Card({ children }: { children: ReactNode }) {
  const className = "flex flex-col gap-2 rounded-lg border border-line p-4";
  return <section className={className}>{children}</section>;
}

/** Mapping over values is fine when each class comes from a `*Classes` const. */
const toneClasses = { ok: "text-success", failed: "text-danger" } as const;
export function Statuses({ tones }: { tones: (keyof typeof toneClasses)[] }) {
  return tones.map((tone) => <p key={tone} className={cx("text-caption", toneClasses[tone])}>{tone}</p>);
}

export function Form({ save }: { save: () => void }) {
  return (
    <form className="flex flex-col gap-4">
      {/* A hidden input carries a value with the form; it isn't a control. */}
      <input type="hidden" name="projectId" value="p1" />
      <input type={"hidden"} name="version" value="3" />
      <Field.Root>
        <Field.Label>Name</Field.Label>
        <Field.Input />
      </Field.Root>
      <div className="flex gap-2">
        <Button variant="primary" onClick={save}>Save changes</Button>
      </div>
    </form>
  );
}

/** Tailwind's own classes are fine in the app's markup: its scales, colors, effects and arbitrary values. */
export function Tailwind({ open }: { open: boolean }) {
  return (
    <article className="mx-auto max-w-3xl rounded-2xl bg-gray-50 px-2.5 py-9 text-sm font-bold text-gray-900 shadow-md">
      <h2 className="text-2xl text-blue-700">Release notes</h2>
      <div className="max-w-[46rem] bg-linear-to-r from-blue-50 to-transparent opacity-80 backdrop-blur-sm" />
      <div className="z-100 border-4 bg-[#0f172a]/90 shadow-[0_1px_2px_rgb(0_0_0/0.1)] transition duration-300 ease-out hover:scale-105" />
      <div className="grid grid-cols-[1fr_auto] [mask-type:alpha] [--progress:40%]" />
      {/* Variants that style the element itself, not its children. */}
      <div className="[&:hover]:bg-gray-100 data-[state=open]:bg-gray-100 has-[>svg]:px-2 [@supports(display:grid)]:grid" data-state={open ? "open" : "closed"} />
      <svg aria-hidden viewBox="0 0 16 16" fill="#0f172a" stroke="red" className="size-4" />
    </article>
  );
}
