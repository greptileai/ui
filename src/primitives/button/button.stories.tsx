"use client";

import { useState } from "react";
import type { Story } from "../../stories";
import { Button } from "./button";

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button size="compact" variant="primary">Continue</Button>
      <Button size="compact" variant="secondary">Save draft</Button>
      <Button size="compact" variant="ghost">Cancel</Button>
      <Button size="compact" variant="danger">Delete</Button>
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
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Button variant="primary" disabled>
      Save
    </Button>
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

export const GreptileGreen: Story = { render: () => <Button size="compact" variant="greptile-green">Greptile Green</Button> };
export const Seafoam: Story = { render: () => <Button size="compact" variant="seafoam">Seafoam</Button> };
export const Lilac: Story = { render: () => <Button size="compact" variant="lilac">Axolotl Lilac</Button> };
export const Pollen: Story = { render: () => <Button size="compact" variant="pollen">Pollen</Button> };
export const Pond: Story = { render: () => <Button size="compact" variant="pond">Pond</Button> };
export const Lavender: Story = { render: () => <Button size="compact" variant="lavender">Lavender</Button> };

export const Brand: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <GreptileGreen.render />
      <Seafoam.render />
      <Lilac.render />
      <Pollen.render />
      <Pond.render />
      <Lavender.render />
    </div>
  ),
};

function LoadingExample() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        size="compact"
        variant="primary"
        loading={loading}
        onClick={() => setLoading(true)}
      >
        Start work
      </Button>
      <Button size="compact" onClick={() => setLoading(false)}>Reset example</Button>
    </div>
  );
}

export const Loading: Story = { render: () => <LoadingExample /> };

const variants = [
  ["primary", "Primary"],
  ["secondary", "Secondary"],
  ["ghost", "Ghost"],
  ["danger", "Danger"],
  ["greptile-green", "Greptile Green"],
  ["seafoam", "Seafoam"],
  ["lilac", "Axolotl Lilac"],
  ["pollen", "Pollen"],
  ["pond", "Pond"],
  ["lavender", "Lavender"],
] as const;

// Phosphor ArrowUp from the Figma reference.
function ArrowUp() {
  return (
    <svg aria-hidden="true" className="size-control-glyph" viewBox="0 0 14 14" fill="currentColor">
      <path d="M11.247 6.43453C11.2064 6.47521 11.1581 6.50748 11.105 6.52949C11.0519 6.55151 10.995 6.56284 10.9375 6.56284C10.88 6.56284 10.8231 6.55151 10.77 6.52949C10.7169 6.50748 10.6686 6.47521 10.628 6.43453L7.4375 3.24352V11.8125C7.4375 11.9285 7.39141 12.0398 7.30936 12.1219C7.22731 12.2039 7.11603 12.25 7 12.25C6.88397 12.25 6.77269 12.2039 6.69064 12.1219C6.60859 12.0398 6.5625 11.9285 6.5625 11.8125V3.24352L3.37203 6.43453C3.28994 6.51662 3.1786 6.56274 3.0625 6.56274C2.9464 6.56274 2.83506 6.51662 2.75297 6.43453C2.67088 6.35244 2.62476 6.2411 2.62476 6.125C2.62476 6.0089 2.67088 5.89756 2.75297 5.81547L6.69047 1.87797C6.7311 1.83729 6.77935 1.80502 6.83246 1.78301C6.88558 1.76099 6.94251 1.74966 7 1.74966C7.05749 1.74966 7.11442 1.76099 7.16754 1.78301C7.22065 1.80502 7.2689 1.83729 7.30953 1.87797L11.247 5.81547C11.2877 5.8561 11.32 5.90435 11.342 5.95746C11.364 6.01057 11.3753 6.06751 11.3753 6.125C11.3753 6.18249 11.364 6.23942 11.342 6.29254C11.32 6.34565 11.2877 6.3939 11.247 6.43453Z" />
    </svg>
  );
}

function TreatmentMatrix() {
  return (
    <table className="w-full text-left text-caption">
      <thead>
        <tr>
          <th scope="col" className="p-1 font-medium">Label</th>
          <th scope="col" className="p-1 font-medium">With icon</th>
          <th scope="col" className="p-1 font-medium">Icon only</th>
        </tr>
      </thead>
      <tbody>
        {variants.map(([variant, label]) => (
          <tr key={variant}>
            <td className="p-1"><Button size="compact" variant={variant}>{label}</Button></td>
            <td className="p-1"><Button size="compact" variant={variant} leadingIcon={<ArrowUp />}>{label}</Button></td>
            <td className="p-1"><Button size="icon" variant={variant} aria-label={`Upload (${label})`}><ArrowUp /></Button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function SeafoamSample() {
  return (
    <div className="mt-4 flex items-center gap-2 text-caption">
      <span>Seafoam</span>
      <Button size="compact" variant="seafoam">Continue</Button>
    </div>
  );
}

export const LightAndDark: Story = {
  render: () => (
    <div className="grid gap-4">
      <div className="grid items-start gap-4 md:grid-cols-2">
        <section className="rounded-lg border border-line bg-surface p-4 text-ink scheme-light">
          <h2 className="mb-2 text-title font-semibold">Light</h2>
          <TreatmentMatrix />
          <SeafoamSample />
        </section>
        <section data-button-preview="dark" className="rounded-lg p-4 scheme-dark">
          <h2 className="mb-2 text-title font-semibold">Dark</h2>
          <TreatmentMatrix />
          <div data-button-preview="black" className="mt-4 flex flex-wrap items-center gap-2 rounded-md p-3 text-caption">
            <span>Seafoam on black</span>
            <Button size="compact" variant="seafoam">Continue</Button>
            <Button size="compact" variant="seafoam">Create task</Button>
          </div>
        </section>
      </div>
      <section className="rounded-lg border border-line bg-surface p-4 text-ink">
        <h2 className="mb-2 text-title font-semibold">Sizes</h2>
        <Sizes.render />
      </section>
    </div>
  ),
};
