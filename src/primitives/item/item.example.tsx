import { Button, Item } from "@greptile/ui";

export function Example() {
  return (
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
      <Item.Root href="/runs/42">
        <Item.Content>
          <Item.Title>Checkout refresh is ready</Item.Title>
          <Item.Description>Studio Agent · 2 minutes ago</Item.Description>
        </Item.Content>
      </Item.Root>
    </div>
  );
}
