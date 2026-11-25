import type { ReactElement } from "react";

export type Meta = { title: string; component: unknown };
export type Story = {
  render: () => ReactElement;
  parameters?: { viewport?: { defaultViewport: "mobile" | "desktop" } };
};
