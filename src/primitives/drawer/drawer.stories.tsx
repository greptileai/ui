import { useState } from "react";
import type { Story } from "../../stories";
import * as Drawer from "./drawer";

function Example({ body, side = "right" }: { body: string; side?: "right" | "left" }) {
  return (
    <Drawer.Root defaultOpen side={side}>
      <Drawer.Trigger>Show details</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>Website redesign</Drawer.Title>
        <Drawer.Description>Owned by Maya Chen</Drawer.Description>
        <p className="text-body text-ink">{body}</p>
        <Drawer.Footer>
          <Drawer.Close>Close</Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer.Root>
  );
}

export const Open: Story = { render: () => <Example body="Refresh the marketing site for the spring launch." /> };

export const Left: Story = {
  render: () => <Example side="left" body="Refresh the marketing site for the spring launch." />,
};

export const LongContent: Story = {
  render: () => <Example body={"Refresh the marketing site for the spring launch. ".repeat(80)} />,
};

export const NarrowViewport: Story = {
  render: () => <Example body="Refresh the marketing site for the spring launch." />,
  viewport: "mobile",
};

function StudioDrawer({ dark = false, artifact = false }: { dark?: boolean; artifact?: boolean }) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  return (
    <section ref={setContainer} data-field-preview={dark ? "Dark" : "Light"} className={dark ? "min-h-screen p-4 scheme-dark" : "min-h-screen p-4 scheme-light"}>
      {container && (
        <Drawer.Root defaultOpen>
          <Drawer.Trigger size="sm">{artifact ? "Artifact details" : "Task details"}</Drawer.Trigger>
          <Drawer.Content size="sm" portalContainer={container}>
            <Drawer.Title>{artifact ? "Artifact details" : "Task details"}</Drawer.Title>
            <Drawer.Description>Keep related work together in one place.</Drawer.Description>
            <dl className="grid gap-2 text-field-message">
              <div className="flex justify-between gap-2"><dt className="text-field-muted">Status</dt><dd>In progress</dd></div>
              <div className="flex justify-between gap-2"><dt className="text-field-muted">Assigned to</dt><dd>Studio Agent</dd></div>
            </dl>
            <Drawer.Footer><Drawer.Close size="sm">Close</Drawer.Close></Drawer.Footer>
          </Drawer.Content>
        </Drawer.Root>
      )}
    </section>
  );
}

export const Studio: Story = { render: () => <StudioDrawer /> };
export const StudioDark: Story = { render: () => <StudioDrawer dark /> };
export const Artifact: Story = { render: () => <StudioDrawer artifact /> };
