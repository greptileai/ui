import type { CSSProperties } from "react";
import { cx } from "../src/cx";
import type { Token } from "./types";

const valueOf = (tokens: Token[], name: string) => tokens.find((token) => token.name === name)?.value ?? "";

const statusClasses = {
  Success: "bg-success-subtle text-success",
  Info: "bg-info-subtle text-info",
  Error: "bg-danger-subtle text-danger",
  Warning: "bg-warning-subtle text-warning",
  Accent: "bg-accent-subtle text-accent",
};
const statuses = Object.keys(statusClasses) as (keyof typeof statusClasses)[];

function RolePreview() {
  return (
    <div className="rounded-lg border border-line bg-surface p-4 text-ink">
      <div className="flex flex-wrap gap-2 text-caption font-medium">
        <span className="rounded-sm bg-primary px-2 py-1 text-on-primary">Primary action</span>
        <span className="rounded-sm bg-surface-muted px-2 py-1 text-ink">Secondary action</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-caption font-medium">
        {statuses.map((status) => (
          <span key={status} className={cx("rounded-sm px-2 py-1", statusClasses[status])}>{status}</span>
        ))}
      </div>
    </div>
  );
}

export function ColorPage({ tokens }: { tokens: Token[] }) {
  const colors = tokens.filter(({ name }) => name.startsWith("--color-"));
  return (
    <>
      <header className="pb-8">
        <h1 className="font-heading text-h1 font-medium">Color</h1>
        <p className="mt-2 text-title text-ink-muted">
          The theme’s colors. Each takes its value from a step of a Greptile palette ramp, named in brackets.
        </p>
      </header>
      <section aria-labelledby="tokens" className="border-t border-line py-6">
        <h2 id="tokens" className="font-heading text-h2 font-medium">Tokens</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {colors.map(({ name, value, note }) => (
            <li key={name} className="flex gap-3">
              <span
                aria-hidden="true"
                className="size-10 shrink-0 rounded-md border border-line bg-(--swatch)"
                style={{ "--swatch": value } as CSSProperties}
              />
              <div className="min-w-0 text-caption">
                <p className="font-mono">{name.slice("--color-".length)}</p>
                <p className="font-mono text-ink-muted">{value}</p>
                {note && <p className="text-ink-muted">{note}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="roles" className="border-t border-line pt-6">
        <h2 id="roles" className="font-heading text-h2 font-medium">Color roles</h2>
        <p className="mt-2 text-body text-ink-muted">Use roles for actions, status, and accents.</p>
        <div className="mt-4">
          <RolePreview />
        </div>
      </section>
    </>
  );
}

const specimenClasses = {
  h1: "font-heading text-h1 font-medium",
  h2: "font-heading text-h2 font-medium",
  h3: "font-heading text-h3 font-medium",
  bodyCopy: "text-title",
  interface: "text-body font-medium",
  compact: "text-caption font-medium",
  code: "font-mono text-caption",
};

/** Each family, the variable that sets it, and its specimens: a role, a sample, its classes and its text-* token. */
type Specimen = { role: string; example: string; style: keyof typeof specimenClasses; text: string };
const families: { font: string; specimens: Specimen[] }[] = [
  {
    font: "--font-heading",
    specimens: [
      { role: "H1", example: "Build your Studio", style: "h1", text: "h1" },
      { role: "H2", example: "Start with a repository", style: "h2", text: "h2" },
      { role: "H3", example: "Review preferences", style: "h3", text: "h3" },
    ],
  },
  {
    font: "--font-sans",
    specimens: [
      { role: "Body", example: "Greptile reviews pull requests as your team works.", style: "bodyCopy", text: "title" },
      { role: "Interface", example: "Save changes", style: "interface", text: "body" },
      { role: "Compact", example: "Applies to this repository only.", style: "compact", text: "caption" },
    ],
  },
  {
    font: "--font-mono",
    specimens: [{ role: "Code", example: "src/review/config.ts", style: "code", text: "caption" }],
  },
];

/** A text-* token's size and line height in px at the default 16px root, such as "14 / 20". */
function sizeLabel(tokens: Token[], text: string): string {
  const size = Number.parseFloat(valueOf(tokens, `--text-${text}`)) * 16;
  const lineHeight = valueOf(tokens, `--text-${text}--line-height`);
  const ratio = lineHeight.match(/^calc\(\s*([\d.]+)\s*\/\s*([\d.]+)\s*\)$/);
  return `${size} / ${Math.round(size * (ratio ? Number(ratio[1]) / Number(ratio[2]) : Number(lineHeight)))}`;
}

export function TypographyPage({ tokens }: { tokens: Token[] }) {
  return (
    <>
      <header className="pb-8">
        <h1 className="font-heading text-h1 font-medium">Typography</h1>
        <p className="mt-2 text-title text-ink-muted">
          Greptile Sans is included. DM Sans and Space Mono use local fonts or the theme’s fallbacks.
        </p>
      </header>
      {families.map(({ font, specimens }) => (
        <section key={font} className="border-t border-line py-6">
          <h2 className="font-heading text-h2 font-medium">{valueOf(tokens, font).split(",")[0]?.replaceAll('"', "")}</h2>
          <dl className="mt-4 divide-y divide-line">
            {specimens.map(({ role, example, style, text }) => (
              <div key={role} className="grid items-baseline gap-2 py-4 sm:flex sm:gap-6">
                <dt className="w-16 shrink-0 text-body font-medium">
                  {role}
                  <span className="mt-1 block font-mono text-caption text-ink-muted">{sizeLabel(tokens, text)}</span>
                </dt>
                <dd className={specimenClasses[style]}>{example}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </>
  );
}
