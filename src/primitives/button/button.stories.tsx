import { ArrowUpIcon, MonitorIcon } from "@phosphor-icons/react/ssr";
import type { Story } from "../../stories";
import { Button } from "./button";

const variants = [
  ["primary", "Primary"],
  ["secondary", "Secondary"],
  ["outline", "Outline"],
  ["ghost", "Ghost"],
  ["ghost-strong", "Ghost strong"],
  ["plain", "Plain"],
  ["danger", "Danger"],
  ["green", "Green"],
  ["lichen", "Lichen"],
  ["axolotl", "Axolotl"],
  ["pollen", "Pollen"],
  ["pond", "Pond"],
  ["tree-frog", "Tree Frog"],
] as const;

const arrowUp = <ArrowUpIcon aria-hidden weight="bold" className="size-4" />;

export const VisualSurface: Story = {
  render: () => (
    <div className="relative grid aspect-16/9 w-sm place-items-center rounded-md border border-line bg-surface-muted text-ink">
      <div className="flex flex-col items-center gap-2 text-caption">
        <MonitorIcon aria-hidden className="size-8" />
        Sandbox desktop preview
      </div>
      <Button variant="overlay" aria-label="Take control of desktop" />
    </div>
  ),
};

export const FilePreviewLinks: Story = {
  render: () => (
    <div className="flex flex-wrap items-baseline gap-3">
      <Button href="/preview/report.txt" target="_blank">Open in new tab</Button>
      <Button href="data:text/plain,Sample%20report" download="report.txt">Download</Button>
    </div>
  ),
};

export const MutedSurface: Story = {
  render: () => (
    <div className="flex items-start gap-4">
      {(["ghost", "ghost-strong"] as const).map((variant) => (
        <div key={variant} className="flex flex-col items-center gap-2">
          <span className="text-caption text-ink-muted">{variant}</span>
          <div className="rounded-lg bg-surface-muted p-4">
            <Button variant={variant} size="icon-lg" aria-label={`Upload (${variant})`}>
              {arrowUp}
            </Button>
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {variants.map(([variant, label]) => (
        <Button key={variant} variant={variant}>
          {label}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="compact">Compact</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Upload">
        {arrowUp}
      </Button>
      <Button size="icon-lg" aria-label="Upload with a roomier target">
        {arrowUp}
      </Button>
      <Button size="icon-round" variant="outline" aria-label="Jump to latest">
        {arrowUp}
      </Button>
    </div>
  ),
};

export const Icons: Story = {
  render: () => (
    <div className="inline-grid grid-cols-4 items-center justify-items-start gap-x-6 gap-y-2">
      {variants.map(([variant, label]) => [
        <Button key={`${variant}-label`} size="compact" variant={variant}>
          {label}
        </Button>,
        <Button key={`${variant}-icon`} size="compact" variant={variant} leadingIcon={arrowUp}>
          {label}
        </Button>,
        <Button key={`${variant}-only`} size="icon" variant={variant} aria-label={`Upload (${label})`}>
          {arrowUp}
        </Button>,
        <Button key={`${variant}-roomy`} size="icon-lg" variant={variant} aria-label={`Upload (${label}, roomy)`}>
          {arrowUp}
        </Button>,
      ])}
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button variant="primary" loading>
        Saving
      </Button>
      <Button leadingIcon={arrowUp} loading>
        Uploading
      </Button>
      <Button size="icon" aria-label="Uploading" loading>
        {arrowUp}
      </Button>
      <Button size="icon-lg" aria-label="Uploading with a roomier target" loading>
        {arrowUp}
      </Button>
      <Button size="icon-round" variant="outline" aria-label="Loading latest" loading>
        {arrowUp}
      </Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex gap-2">
      <Button variant="primary" disabled>
        Save
      </Button>
      <Button disabled>Cancel</Button>
      <Button size="icon-lg" aria-label="Upload" disabled>
        {arrowUp}
      </Button>
    </div>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="max-w-3xs">
      <Button>Export every project and its full history as a spreadsheet</Button>
    </div>
  ),
  viewport: "mobile",
};
