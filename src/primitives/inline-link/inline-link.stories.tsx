import { useState } from "react";
import type { Story } from "../../stories";
import { Message } from "../message/message";
import { InlineLink } from "./inline-link";

function Mentions() {
  const [opened, setOpened] = useState(false);
  return (
    <>
      Ask <InlineLink onClick={() => setOpened(true)}>@mia</InlineLink> and <InlineLink>@sam</InlineLink> to review the
      checkout flow.
      {opened && <output className="block">Opened @mia’s details.</output>}
    </>
  );
}

export const Default: Story = {
  render: () => (
    <div className="grid max-w-md gap-4">
      <p className="text-title">
        See the <InlineLink href="#checkout-notes">checkout notes</InlineLink> for the handoff.
      </p>
      <div id="checkout-notes" className="grid gap-2">
        <h2 className="text-caption text-ink-muted">Neutral message</h2>
        <Message author="user" tone="neutral"><Mentions /></Message>
      </div>
      <div className="grid gap-2">
        <h2 className="text-caption text-ink-muted">Tinted message</h2>
        <Message author="user" tone="lichen"><Mentions /></Message>
      </div>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="grid max-w-md gap-2">
      {(["neutral", "green", "lichen", "axolotl", "pollen", "pond", "tree-frog"] as const).map((tone) => (
        <Message key={tone} author="user" tone={tone}>
          Open the <InlineLink href="/docs/checkout">checkout notes</InlineLink>. <Mentions />
        </Message>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="grid gap-2">
      <p className="text-caption">In caption text, see the <InlineLink href="/docs/checkout">checkout notes</InlineLink>.</p>
      <p className="text-body">In body text, <Mentions /></p>
      <p className="text-title">In title text, <Mentions /></p>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <p>
      Details for <InlineLink onClick={() => {}} disabled>@mia</InlineLink> are unavailable.
    </p>
  ),
};

export const InheritedTone: Story = {
  render: () => (
    <p className="text-caption text-danger">
      That code isn’t right. <InlineLink tone="inherit" onClick={() => {}}>Send a new code</InlineLink>.
    </p>
  ),
  play: async (page) => {
    const matches = await page.getByRole("button", { name: "Send a new code" }).evaluate((button) => {
      const text = getComputedStyle(button.parentElement!);
      const action = getComputedStyle(button);
      return action.color === text.color && action.fontSize === text.fontSize && action.textDecorationLine === "underline";
    });
    if (!matches) throw new Error("The underlined action must match the surrounding text color and size");
  },
};

export const LongLabel: Story = {
  render: () => (
    <p className="text-body">
      Before changing the payment flow, review{" "}
      <InlineLink href="/docs/checkout">the design notes for discounts, gift cards, and accessibility in checkout</InlineLink>.
    </p>
  ),
  viewport: "mobile",
};
