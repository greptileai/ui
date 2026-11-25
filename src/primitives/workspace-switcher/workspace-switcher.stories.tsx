import { useState } from "react";
import type { Story } from "../../stories";
import { WorkspaceSwitcher } from "./workspace-switcher";

const options = [{ id: "studio", name: "Greptile Studio", detail: "12 teammates" }, { id: "personal", name: "Personal workspace" }];

function Example({ dark = false, open = true, long = false }: { dark?: boolean; open?: boolean; long?: boolean }) {
  const [value, setValue] = useState("studio");
  return (
    <section data-field-preview={dark ? "Dark" : "Light"} className={dark ? "min-h-screen p-4 scheme-dark" : "min-h-screen p-4 scheme-light"}>
      <WorkspaceSwitcher options={long ? [...options, { id: "infra", name: "Shared infrastructure and developer productivity workspace" }] : options} value={value} onValueChange={setValue} onCreate={() => setValue("personal")} defaultOpen={open} />
    </section>
  );
}

export const Open: Story = { render: () => <Example /> };
export const LongContent: Story = { render: () => <Example long /> };
export const NarrowViewport: Story = { render: () => <Example />, viewport: "mobile" };
export const Studio: Story = { render: () => <Example /> };
export const StudioDark: Story = { render: () => <Example dark /> };
export const Closed: Story = { render: () => <Example open={false} /> };

export const Default: Story = Closed;
