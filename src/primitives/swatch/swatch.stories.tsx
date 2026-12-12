import { DotsNineIcon, GridFourIcon } from "@phosphor-icons/react/ssr";
import { useRef, useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import * as Dialog from "../dialog/dialog";
import * as Field from "../field/field";
import * as Swatch from "./swatch";

const bubbleShapes = [
  { label: "Default", path: "M7 5H17Q22 5 22 10V18H7Q2 18 2 13V10Q2 5 7 5Z" },
  { label: "Cloud", path: "M7 4H16A5 5 0 0 1 16 14H7A5 5 0 0 1 7 4ZM15 15A2 2 0 1 1 15 19A2 2 0 1 1 15 15ZM20 19A1 1 0 1 1 20 21A1 1 0 1 1 20 19Z" },
  { label: "Pointed", path: "M4 5H16Q18 5 18 7V12L22 18H4Q2 18 2 16V7Q2 5 4 5Z" },
  { label: "Brutalist", path: "M9 5H19Q21 5 21 11V14Q21 18 14 18H5Q3 18 3 12V8Q3 5 9 5Z" },
  { label: "Blob", path: "M10 5C16 4 22 7 22 12S16 19 11 19C5 19 2 17 2 13S5 6 10 5Z" },
  { label: "3D", path: "M8 5H16A6 6 0 0 1 22 11V13A6 6 0 0 1 16 19H8A6 6 0 0 1 2 13V11A6 6 0 0 1 8 5Z" },
  { label: "Burst", path: "M2 8L4 9L4.5 5L7 8L8 5L10 8L12 4L14 8L16 5L17 8L19.5 5L20 9L22 8L21 12L22 16L20 15L19.5 19L17 16L16 19L14 16L12 20L10 16L8 19L7 16L4.5 19L4 15L2 16L3 12Z" },
];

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
        <Swatch.Root aria-labelledby="swatch-shape-label" defaultValue="Default">
          {bubbleShapes.map(({ label, path }) => (
            <Swatch.Item key={label} value={label} aria-label={label} shape={path}>
              {label === "Brutalist" && <path d="M21 9V14Q21 18 14 18H5L7 20H15Q23 20 23 15V11Z" className="fill-ink" />}
              {label === "3D" && <path d="M8 7H16C20 7 21 10 17 11H7C3 11 4 7 8 7Z" className="fill-highlight/70" />}
            </Swatch.Item>
          ))}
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
      action={<Swatch.Add aria-label="Add custom color" />}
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
