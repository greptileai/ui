import { EyeIcon, EyeSlashIcon, MagnifyingGlassIcon, PaperclipIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import * as Field from "../field/field";
import * as InputGroup from "./input-group";

const searchIcon = <MagnifyingGlassIcon aria-hidden weight="bold" className="size-4" />;

export const Default: Story = {
  render: () => (
    <div className="w-3xs">
      <Field.Root name="query">
        <Field.Label>Search repositories</Field.Label>
        <InputGroup.Root>
          <InputGroup.Addon>{searchIcon}</InputGroup.Addon>
          <InputGroup.Input type="search" placeholder="greptile/ui" />
        </InputGroup.Root>
      </Field.Root>
    </div>
  ),
};

export const Url: Story = {
  render: () => (
    <div className="w-sm">
      <Field.Root name="webhookUrl">
        <Field.Label>Webhook URL</Field.Label>
        <InputGroup.Root>
          <InputGroup.Addon>https://</InputGroup.Addon>
          <InputGroup.Input defaultValue="hooks.example.com/greptile" />
        </InputGroup.Root>
        <Field.Description>We send a request here when a review finishes.</Field.Description>
      </Field.Root>
    </div>
  ),
};

function PasswordField() {
  const [visible, setVisible] = useState(false);
  return (
    <Field.Root name="apiToken">
      <Field.Label>API token</Field.Label>
      <InputGroup.Root>
        <InputGroup.Input type={visible ? "text" : "password"} defaultValue="example-token" />
        <InputGroup.Addon align="inline-end">
          <Button
            variant="ghost"
            size="icon"
            aria-label={visible ? "Hide token" : "Show token"}
            onClick={() => setVisible((shown) => !shown)}
          >
            {visible ? (
              <EyeSlashIcon aria-hidden weight="bold" className="size-4" />
            ) : (
              <EyeIcon aria-hidden weight="bold" className="size-4" />
            )}
          </Button>
        </InputGroup.Addon>
      </InputGroup.Root>
      <Field.Description>Only shown once. Store it somewhere safe.</Field.Description>
    </Field.Root>
  );
}

export const Password: Story = {
  render: () => (
    <div className="w-3xs">
      <PasswordField />
    </div>
  ),
};

function MessageComposer({ disabled = false }: { disabled?: boolean }) {
  const [draft, setDraft] = useState("");
  return (
    <Field.Root name="message" disabled={disabled}>
      <InputGroup.Root>
        <InputGroup.Addon align="block-start">
          <span className="text-caption">Replying in Design review</span>
        </InputGroup.Addon>
        <InputGroup.Textarea
          rows={2}
          aria-label="Message"
          placeholder="What would you like to build?"
          value={draft}
          onValueChange={setDraft}
        />
        <InputGroup.Addon align="block-end">
          <Button variant="ghost" size="icon" aria-label="Attach a file" disabled={disabled}>
            <PaperclipIcon aria-hidden weight="bold" className="size-4" />
          </Button>
          <div className="ms-auto">
            <Button variant="primary" size="sm" disabled={disabled || !draft.trim()}>
              Send
            </Button>
          </div>
        </InputGroup.Addon>
      </InputGroup.Root>
    </Field.Root>
  );
}

export const Composer: Story = {
  render: () => (
    <div className="w-md">
      <MessageComposer />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex w-3xs flex-col gap-4">
      {(["compact", "sm", "md", "lg"] as const).map((size) => (
        <Field.Root key={size} name={size}>
          <Field.Label>{size}</Field.Label>
          <InputGroup.Root size={size}>
            <InputGroup.Addon>{searchIcon}</InputGroup.Addon>
            <InputGroup.Input type="search" placeholder="Search runs" />
          </InputGroup.Root>
        </Field.Root>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex w-sm flex-col gap-4">
      <Field.Root name="webhookUrl" disabled>
        <Field.Label>Webhook URL</Field.Label>
        <InputGroup.Root>
          <InputGroup.Addon>https://</InputGroup.Addon>
          <InputGroup.Input defaultValue="hooks.example.com/greptile" />
        </InputGroup.Root>
        <Field.Description>Only owners can change where reviews are sent.</Field.Description>
        <Field.Error>Enter a URL.</Field.Error>
      </Field.Root>
      <MessageComposer disabled />
    </div>
  ),
};

export const Invalid: Story = {
  render: () => (
    <div className="w-sm">
      <Field.Root name="webhookUrl" invalid>
        <Field.Label>Webhook URL</Field.Label>
        <InputGroup.Root>
          <InputGroup.Addon>https://</InputGroup.Addon>
          <InputGroup.Input defaultValue="hooks.example" />
        </InputGroup.Root>
        <Field.Description>We send a request here when a review finishes.</Field.Description>
        <Field.Error>Enter a full address, such as hooks.example.com/greptile.</Field.Error>
      </Field.Root>
    </div>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="w-3xs">
      <Field.Root name="webhookUrl" invalid>
        <Field.Label>Address that receives a request every time a review finishes or fails</Field.Label>
        <InputGroup.Root>
          <InputGroup.Addon>https://</InputGroup.Addon>
          <InputGroup.Input defaultValue="hooks.internal-platform-tooling.example-holdings-international.com/greptile/reviews" />
        </InputGroup.Root>
        <Field.Description>
          We retry three times over an hour, then pause the webhook and email the workspace owners.
        </Field.Description>
        <Field.Error>This address didn't answer the last five requests. Check it, or enter another one.</Field.Error>
      </Field.Root>
    </div>
  ),
};
