import type { Story } from "../../stories";
import { AppWindowIcon, FileTextIcon, GlobeIcon, TerminalIcon } from "@phosphor-icons/react/ssr";
import { Badge } from "../badge/badge";
import { Button } from "../button/button";
import * as Item from "./item";

export const AppTiles: Story = {
  render: () => (
    <div className="grid w-sm grid-cols-2 gap-2">
      <Item.Root variant="tile" href="https://example.com" target="_blank" aria-label="Open Dashboard in new tab">
        <Item.Media>
          <span className="grid size-12 place-items-center rounded-xl bg-info-subtle text-info">
            <AppWindowIcon aria-hidden className="size-6" />
          </span>
        </Item.Media>
        <Item.Content><Item.Title>Dashboard</Item.Title></Item.Content>
      </Item.Root>
      <Item.Root variant="tile" onClick={() => {}} aria-label="App details for Reports">
        <Item.Media>
          <span className="grid size-12 place-items-center rounded-xl bg-surface-muted text-ink-muted">
            <FileTextIcon aria-hidden className="size-6" />
          </span>
        </Item.Media>
        <Item.Content><Item.Title>Reports</Item.Title></Item.Content>
      </Item.Root>
    </div>
  ),
};

export const LauncherRows: Story = {
  render: () => (
    <div className="flex w-sm flex-col gap-1">
      <Item.Root variant="row" onClick={() => {}}>
        <Item.Media><FileTextIcon aria-hidden className="size-4" /></Item.Media>
        <Item.Content><Item.Title>Files</Item.Title></Item.Content>
      </Item.Root>
      <Item.Root variant="row" density="comfortable" onClick={() => {}}>
        <Item.Media><TerminalIcon aria-hidden className="size-4" /></Item.Media>
        <Item.Content><Item.Title>Terminal</Item.Title></Item.Content>
      </Item.Root>
      <Item.Root variant="row" density="spacious" href="/preview" target="_blank">
        <Item.Media><GlobeIcon aria-hidden className="size-4" /></Item.Media>
        <Item.Content>
          <Item.Title>Open preview</Item.Title>
          <Item.Description>localhost:3000 · opens in a new tab</Item.Description>
        </Item.Content>
      </Item.Root>
    </div>
  ),
};

export const Default: Story = {
  render: () => (
    <div className="flex w-sm flex-col gap-2">
      <Item.Root>
        <Item.Content>
          <Item.Title level={2} size="sm">
            Recent runs
          </Item.Title>
        </Item.Content>
        <Item.Actions>
          <Button size="sm">View all</Button>
        </Item.Actions>
      </Item.Root>
      <Item.Root href="#unread">
        <Item.Content>
          <span className="inline-flex items-center gap-1 text-micro text-info">
            <span aria-hidden className="size-1 shrink-0 rounded-full bg-current" />
            Unread
          </span>
          <Item.Title>Checkout refresh is ready</Item.Title>
          <Item.Description>Studio Agent · 2 minutes ago</Item.Description>
        </Item.Content>
      </Item.Root>
      <Item.Root href="#read">
        <Item.Content>
          <span className="inline-flex items-center gap-1 text-micro text-ink-muted">
            <span aria-hidden className="size-1 shrink-0 rounded-full bg-current" />
            Read
          </span>
          <Item.Title tone="muted">Billing migration finished</Item.Title>
          <Item.Description>Studio Agent · Yesterday</Item.Description>
        </Item.Content>
      </Item.Root>
      <Item.Root>
        <Item.Media>
          <Badge>Draft</Badge>
        </Item.Media>
        <Item.Content>
          <Item.Title>A run with a very long name that needs to wrap onto a second line in a narrow column</Item.Title>
          <Item.Description>Studio Agent · Last week</Item.Description>
        </Item.Content>
        <Item.Actions>
          <Button size="sm">Open</Button>
        </Item.Actions>
      </Item.Root>
    </div>
  ),
};

export const Card: Story = {
  render: () => (
    <div className="grid gap-4">
      <Item.Root variant="card">
        <Item.Media>
          <FileTextIcon className="size-4" />
        </Item.Media>
        <Item.Content>
          <Item.Title>checkout-reference.png</Item.Title>
          <Item.Description>248 KB · Attached</Item.Description>
        </Item.Content>
        <div className="flex justify-end">
          <Button size="sm">Remove</Button>
        </div>
      </Item.Root>
      <Item.Root variant="card" elevation="flat" density="compact">
        <Item.Media>
          <FileTextIcon className="size-4" />
        </Item.Media>
        <Item.Content>
          <Item.Title size="sm">compact-preview.png</Item.Title>
          <Item.Description>120 KB · Flat compact card</Item.Description>
        </Item.Content>
      </Item.Root>
    </div>
  ),
};

export const CardWithHeader: Story = {
  render: () => (
    <Item.Root variant="card">
      <Item.Header>
        <CheckoutScreenshot />
      </Item.Header>
      <Item.Content>
        <Item.Title>Checkout preview</Item.Title>
        <Item.Description>Staging</Item.Description>
      </Item.Content>
      <Item.Actions>
        <Button size="sm" variant="primary">
          Open preview
        </Button>
      </Item.Actions>
    </Item.Root>
  ),
};

/** A sample screenshot for the story, drawn in the card's ink. An app passes an `<img>` with alt text, or an `<iframe>`. */
function CheckoutScreenshot() {
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <title>The checkout page: payment fields beside an order summary</title>
      <path d="M0 14h160M12 7h24M12 26h40" vectorEffect="non-scaling-stroke" />
      <rect x="12" y="34" width="64" height="10" rx="2" vectorEffect="non-scaling-stroke" />
      <rect x="12" y="50" width="64" height="10" rx="2" vectorEffect="non-scaling-stroke" />
      <rect x="12" y="66" width="64" height="10" rx="2" vectorEffect="non-scaling-stroke" />
      <rect x="88" y="26" width="60" height="50" rx="2" vectorEffect="non-scaling-stroke" />
      <path d="M96 38h44M96 48h44M96 58h28" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
