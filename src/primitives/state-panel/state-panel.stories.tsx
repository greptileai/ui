import { FolderSimpleIcon, InfoIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import { StatePanel } from "./state-panel";

const emptyCases = [
  ["Your next idea starts here", "Create a task"],
  ["Connect a repository", "Connect repository"],
  ["No matching tasks", "Clear filters"],
] as const;
const errorCases = [
  ["Connection interrupted", "Try again"],
  ["You do not have access", "Request access"],
  ["This task needs another try", "Try again"],
] as const;

function Examples({ dark = false, error = false }: { dark?: boolean; error?: boolean }) {
  const [action, setAction] = useState("");
  return (
    <section data-field-preview={dark ? "Dark" : "Light"} className={dark ? "grid gap-4 rounded-lg p-4 scheme-dark" : "grid gap-4 rounded-lg p-4 scheme-light"}>
      <h2 className="text-caption text-field-muted">{dark ? "Dark" : "Light"}</h2>
      {(error ? errorCases : emptyCases).map(([title, label]) => (
        <StatePanel key={title} title={title} description={error ? "Your work is saved. You can pick up where you left off." : "Give Studio a task and build something useful."} icon={error ? <InfoIcon className="size-4" /> : <FolderSimpleIcon className="size-4" />} action={<Button variant="primary" size="sm" onClick={() => setAction(label)}>{label}</Button>} />
      ))}
      {action && <output className="text-field-message text-field-muted">{action} requested</output>}
    </section>
  );
}

export const Default: Story = { render: () => <Examples /> };
export const Studio: Story = {
  render: () => <div className="grid gap-4 lg:grid-cols-2"><Examples /><Examples dark /></div>,
};
export const Errors: Story = {
  render: () => <div className="grid gap-4 lg:grid-cols-2"><Examples error /><Examples error dark /></div>,
};
