import { base } from "../tokens/color.tokens.json";
import { font, text } from "../tokens/type.tokens.json";

type ColorStep = { $value: string; $description?: string };
type Ramp = { $description: string } & Record<string, ColorStep | string>;
const ramps: Record<string, Ramp | ColorStep | string> = base;
const scales = Object.entries(ramps).flatMap(([family, ramp]) => {
  if (typeof ramp === "string" || "$value" in ramp) return [];
  const { $description: title, ...steps } = ramp;
  const swatches = Object.entries(steps).flatMap(([step, token]) => typeof token === "string" ? [] : [{ step, token }]);
  return [{ family, title, swatches }];
});

const statusStyles = {
  Success: "bg-success-subtle text-success",
  Info: "bg-info-subtle text-info",
  Error: "bg-danger-subtle text-danger",
  Warning: "bg-warning-subtle text-warning",
  Accent: "bg-accent-subtle text-accent",
};

function RolePreview() {
  return (
    <div className="rounded-lg border border-line bg-surface p-4 text-ink">
      <div className="flex flex-wrap gap-2 text-sm font-medium">
        <span className="rounded-sm bg-primary px-2 py-1 text-on-primary">Primary action</span>
        <span className="rounded-sm bg-surface-muted px-2 py-1 text-ink">Secondary action</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-sm font-medium">
        {Object.entries(statusStyles).map(([label, classes]) => (
          <span key={label} className={`rounded-sm px-2 py-1 ${classes}`}>{label}</span>
        ))}
      </div>
    </div>
  );
}

export function ColorPage() {
  return (
    <>
      <header className="pb-8">
        <h1 className="font-heading text-h1 font-medium">Color</h1>
        <p className="mt-2 text-lg text-ink-muted">One Greptile palette for product and brand. Dots mark the source colors.</p>
      </header>
      <section aria-labelledby="scales" className="border-t border-line py-6">
        <h2 id="scales" className="font-heading text-h2 font-medium">Shared scales</h2>
        <div className="mt-5 space-y-6">
          {scales.map(({ family, title, swatches }) => {
            const anchors = swatches.flatMap(({ step, token }) =>
              token.$description ? [`${step} ${token.$description}`] : [],
            );
            return (
              <section key={family} className="grid gap-3 lg:flex lg:items-center">
                <div className="basis-1/6 lg:shrink-0">
                  <h3 className="text-lg font-medium">{title}</h3>
                  <p className="text-sm text-ink-muted">{anchors.join(" · ")}</p>
                </div>
                <ol data-swatches className="grid min-w-0 flex-1 gap-2" aria-label={`${title} color steps`}>
                  {swatches.map(({ step, token }) => (
                    <li key={step} className="space-y-1 font-mono text-sm">
                      <span className="text-ink-muted">
                        {step}{token.$description && " •"}
                      </span>
                      <div
                        aria-hidden="true"
                        className="h-8 rounded-md border border-line"
                        style={{ backgroundColor: token.$value }}
                      />
                      <span className="block text-ink-muted">{token.$value}</span>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
      </section>
      <section aria-labelledby="roles" className="border-t border-line pt-6">
        <h2 id="roles" className="font-heading text-h2 font-medium">Color roles</h2>
        <p className="mt-2 text-md text-ink-muted">Use roles for actions, status, and accents.</p>
        <div className="mt-4">
          <RolePreview />
        </div>
      </section>
    </>
  );
}

const headingSamples = [
  { role: "H1", example: "Build your Studio", token: text.h1, classes: "font-heading text-h1 font-medium" },
  { role: "H2", example: "Start with a repository", token: text.h2, classes: "font-heading text-h2 font-medium" },
  { role: "H3", example: "Review preferences", token: text.h3, classes: "font-heading text-h3 font-medium" },
];
const bodySamples = [
  { role: "Body", example: "Greptile reviews pull requests as your team works.", token: text.lg, classes: "text-lg" },
  { role: "Interface", example: "Save changes", token: text.md, classes: "text-md font-medium" },
  { role: "Compact", example: "Applies to this repository only.", token: text.sm, classes: "text-sm font-medium" },
];
const monoSamples = [{ role: "Code", example: "src/review/config.ts", token: text.sm, classes: "font-mono text-sm" }];

function TypeSpecimens({ title, samples }: { title: string; samples: typeof headingSamples }) {
  return (
    <section className="border-t border-line py-6">
      <h2 className="font-heading text-h2 font-medium">{title}</h2>
      <dl className="mt-4 divide-y divide-line">
        {samples.map(({ role, example, token, classes }) => {
          const { fontSize, lineHeight } = token.$value;
          return (
            <div key={role} className="grid items-baseline gap-2 py-4 sm:flex sm:gap-6">
              <dt className="w-16 shrink-0 text-md font-medium">
                {role}
                <span className="mt-1 block font-mono text-sm text-ink-muted">
                  {fontSize.value} / {Math.round(fontSize.value * lineHeight)}
                </span>
              </dt>
              <dd className={classes}>{example}</dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

export function TypographyPage() {
  return (
    <>
      <header className="pb-8">
        <h1 className="font-heading text-h1 font-medium">Typography</h1>
        <p className="mt-2 text-lg text-ink-muted">Greptile Sans is included. DM Sans and Space Mono use local fonts or the theme’s fallbacks.</p>
      </header>
      <TypeSpecimens title={font.heading.$value[0]} samples={headingSamples} />
      <TypeSpecimens title={font.sans.$value[0]} samples={bodySamples} />
      <TypeSpecimens title={font.mono.$value[0]} samples={monoSamples} />
    </>
  );
}
