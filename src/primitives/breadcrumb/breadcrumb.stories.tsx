import { HouseIcon } from "@phosphor-icons/react";
import type { Story } from "../../stories";
import { Breadcrumb } from "./breadcrumb";

const ancestors = [{ href: "#studio", label: "Studio" }, { href: "#checkout", label: "Checkout" }];

function Examples({ scope = "Workspace" }: { scope?: string }) {
  const firstIcon = <HouseIcon className="size-3" />;
  return (
    <div className="grid gap-4">
      <Breadcrumb label={scope + " breadcrumb"} ancestors={ancestors} current="Task details" />
      <Breadcrumb label={scope + " breadcrumb with icon"} ancestors={ancestors} current="Task details" firstIcon={firstIcon} />
      <Breadcrumb label={scope + " collapsed breadcrumb"} ancestors={ancestors} current="Task details" firstIcon={firstIcon} collapse />
    </div>
  );
}
export const Default: Story = { render: () => <Examples /> };
export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="grid gap-4 rounded-lg p-4 scheme-light"><h2 className="text-caption text-field-muted">Light</h2><Examples /></section>
      <section data-field-preview="Dark" className="grid gap-4 rounded-lg p-4 scheme-dark"><h2 className="text-caption text-field-muted">Dark</h2><Examples scope="Dark workspace" /></section>
    </div>
  ),
};
