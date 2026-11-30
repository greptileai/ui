import type { Story } from "../../stories";
import { Badge } from "../badge/badge";
import { Button } from "../button/button";
import * as Item from "./item";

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
