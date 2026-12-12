import { ChatCircleIcon, ChatTeardropIcon, CloudIcon, DotsNineIcon, GridFourIcon } from "@phosphor-icons/react/ssr";
import { useRef, useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import * as Dialog from "../dialog/dialog";
import * as Field from "../field/field";
import * as Swatch from "./swatch";

function MessageColor() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Swatch.Root
        aria-labelledby="swatch-color-label"
        defaultValue="lichen"
        action={
          <Swatch.Add
            ref={trigger}
            aria-label="Add custom color"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          />
        }
      >
        <Swatch.Item value="default" aria-label="Default" />
        <Swatch.Item value="lichen" aria-label="Lichen"><span className="size-full bg-brand-lichen" /></Swatch.Item>
        <Swatch.Item value="axolotl" aria-label="Axolotl"><span className="size-full bg-brand-axolotl" /></Swatch.Item>
        <Swatch.Item value="pond" aria-label="Pond"><span className="size-full bg-brand-pond" /></Swatch.Item>
      </Swatch.Root>
      <Dialog.Content finalFocus={trigger}>
        <Dialog.Title>Add custom color</Dialog.Title>
        <Dialog.Description>The app opens its color picker here.</Dialog.Description>
        <Button onClick={() => setOpen(false)}>Done</Button>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <p id="swatch-color-label" className="text-caption text-ink-muted">Message color</p>
        <MessageColor />
      </div>
      <div>
        <p id="swatch-shape-label" className="text-caption text-ink-muted">Chat bubble shape</p>
        <Swatch.Root aria-labelledby="swatch-shape-label" defaultValue="round">
          <Swatch.Item value="round" aria-label="Round"><ChatCircleIcon className="size-3.5" /></Swatch.Item>
          <Swatch.Item value="pointed" aria-label="Pointed"><ChatTeardropIcon className="size-3.5" /></Swatch.Item>
          <Swatch.Item value="cloud" aria-label="Cloud"><CloudIcon className="size-3.5" /></Swatch.Item>
        </Swatch.Root>
      </div>
      <div>
        <p id="swatch-background-label" className="text-caption text-ink-muted">Session background</p>
        <Swatch.Root aria-labelledby="swatch-background-label" defaultValue="dots">
          <Swatch.Item value="none" aria-label="None" />
          <Swatch.Item value="dots" aria-label="Dots"><DotsNineIcon className="size-4" /></Swatch.Item>
          <Swatch.Item value="grid" aria-label="Grid"><GridFourIcon className="size-3.5" /></Swatch.Item>
        </Swatch.Root>
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Swatch.Root
      aria-label="Message color"
      defaultValue="default"
      disabled
      action={<Swatch.Add aria-label="Add custom color" disabled />}
    >
      <Swatch.Item value="default" aria-label="Default" />
      <Swatch.Item value="lichen" aria-label="Lichen"><span className="size-full bg-brand-lichen" /></Swatch.Item>
    </Swatch.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root name="color" invalid>
      <Swatch.Root aria-label="Message color" required>
        <Swatch.Item value="default" aria-label="Default" />
        <Swatch.Item value="lichen" aria-label="Lichen"><span className="size-full bg-brand-lichen" /></Swatch.Item>
      </Swatch.Root>
      <Field.Error>Choose a message color.</Field.Error>
    </Field.Root>
  ),
};

export const LongLabel: Story = {
  viewport: "mobile",
  render: () => (
    <div className="w-16">
      <Swatch.Root
        aria-label="Session background for conversations opened from this workspace"
        action={<Swatch.Add aria-label="Upload a custom background image for your sessions" />}
      >
        <Swatch.Item value="none" aria-label="Default background inherited from the current theme" />
        <Swatch.Item value="dots" aria-label="Repeating pattern of dots">
          <DotsNineIcon className="size-4" />
        </Swatch.Item>
        <Swatch.Item value="grid" aria-label="Repeating square grid">
          <GridFourIcon className="size-3.5" />
        </Swatch.Item>
      </Swatch.Root>
    </div>
  ),
};
