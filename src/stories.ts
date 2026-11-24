import type { ReactElement } from "react";

/** Minimal Component Story Format types, so stories typecheck without Storybook installed. */
export type Meta = { title: string; component: unknown };
export type Story = {
  render: () => ReactElement;
  parameters?: { viewport?: { defaultViewport: "mobile" | "desktop" } };
};
