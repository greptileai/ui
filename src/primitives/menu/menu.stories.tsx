import { CopyIcon, DotsThreeIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import type { Story } from "../../stories";
import { Tooltip } from "../tooltip/tooltip";
import * as Menu from "./menu";

function Example({ items }: { items: string[] }) {
  return (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Content>
        {items.map((item) => (
          <Menu.Item key={item}>
            {item === "Duplicate" && <CopyIcon aria-hidden className="size-3.5" />}
            {item}
          </Menu.Item>
        ))}
        <Menu.Separator />
        <Menu.Item tone="danger">Delete</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  );
}

export const Open: Story = { render: () => <Example items={["Duplicate", "Move", "Pin"]} /> };

export const PressedIconTrigger: Story = {
  render: () => (
    <Menu.Root defaultOpen>
      <Menu.Trigger variant="ghost" size="icon" pressedWhenOpen aria-label="Actions">
        <DotsThreeIcon aria-hidden className="size-3.5" />
      </Menu.Trigger>
      <Menu.Content>
        <Menu.Item>Duplicate</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
};

export const IconTriggerWithOnlyTooltipOpen: Story = {
  render: () => (
    <Menu.Root>
      <Tooltip content="Actions" defaultOpen>
        <Menu.Trigger variant="ghost" size="icon" pressedWhenOpen aria-label="Actions">
          <DotsThreeIcon aria-hidden className="size-3.5" />
        </Menu.Trigger>
      </Tooltip>
      <Menu.Content>
        <Menu.Item>Duplicate</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
  play: async (page) => {
    const button = page.getByRole("button", { name: "Actions", exact: true });
    const tooltip = page.getByText("Actions", { exact: true });
    await tooltip.waitFor({ timeout: 3000 });
    if ((await button.getAttribute("aria-expanded")) !== "false") {
      throw new Error("The menu should stay closed while only its tooltip is open");
    }
    await page.mouse.move(0, 0);
    const hasFill = await button.evaluate(async (element) => {
      await Promise.all(element.getAnimations().map((animation) => animation.finished));
      const canvas = document.createElement("canvas").getContext("2d")!;
      canvas.fillStyle = getComputedStyle(element).backgroundColor;
      canvas.fillRect(0, 0, 1, 1);
      return canvas.getImageData(0, 0, 1, 1).data[3] !== 0;
    });
    if (hasFill) {
      throw new Error("Opening only the tooltip should not fill the menu trigger background");
    }
  },
};

export const LongContent: Story = {
  render: () => (
    <Example
      items={[
        "Move every open task in this project to the next milestone",
        ...Array.from({ length: 40 }, (_, i) => `Move to milestone ${i + 1}`),
      ]}
    />
  ),
};

export const NarrowViewport: Story = {
  render: () => <Example items={["Duplicate", "Move", "Pin"]} />,
  viewport: "mobile",
};

export const Tones: Story = {
  render: () => (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Content>
        <Menu.Item>Pin</Menu.Item>
        <Menu.Item tone="danger">Delete</Menu.Item>
        <Menu.Item disabled>Restore</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
};

export const Groups: Story = {
  render: () => (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Export</Menu.Trigger>
      <Menu.Content>
        <Menu.Group>
          <Menu.GroupLabel>This view</Menu.GroupLabel>
          <Menu.Item>Export as CSV</Menu.Item>
          <Menu.Item>Export as PDF</Menu.Item>
        </Menu.Group>
        <Menu.Separator />
        <Menu.Group>
          <Menu.GroupLabel>Whole project</Menu.GroupLabel>
          <Menu.Item>Export as CSV</Menu.Item>
          <Menu.Item>Export as PDF</Menu.Item>
        </Menu.Group>
      </Menu.Content>
    </Menu.Root>
  ),
};

export const Submenu: Story = {
  render: () => (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Content>
        <Menu.SubmenuRoot defaultOpen>
          <Menu.SubmenuTrigger>Export</Menu.SubmenuTrigger>
          <Menu.Content>
            <Menu.Item>Export as CSV</Menu.Item>
            <Menu.Item>Export as PDF</Menu.Item>
          </Menu.Content>
        </Menu.SubmenuRoot>
      </Menu.Content>
    </Menu.Root>
  ),
};

export const ClosedSubmenu: Story = {
  render: () => (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Content>
        <Menu.SubmenuRoot>
          <Menu.SubmenuTrigger>Export</Menu.SubmenuTrigger>
          <Menu.Content side="inline-end">
            <Menu.Item>Export as CSV</Menu.Item>
            <Menu.Item>Export as PDF</Menu.Item>
          </Menu.Content>
        </Menu.SubmenuRoot>
      </Menu.Content>
    </Menu.Root>
  ),
};

export const Searchable: Story = {
  render: () => (
    <Menu.FilterProvider>
      <Menu.Root defaultOpen>
        <Menu.Trigger>New tab</Menu.Trigger>
        <Menu.Content aria-label="New tab">
          <Menu.Input aria-label="Search sessions, bots, or settings" placeholder="Search or jump to…" />
          <Menu.List>
            <Menu.Item>New session</Menu.Item>
            <Menu.Item>Settings</Menu.Item>
          </Menu.List>
          <Menu.Empty>No matches found.</Menu.Empty>
        </Menu.Content>
      </Menu.Root>
    </Menu.FilterProvider>
  ),
};

export const SearchableSubmenu: Story = {
  render: () => (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Content>
        <Menu.Item>Rename</Menu.Item>
        <Menu.FilterProvider autoHighlight>
          <Menu.SubmenuRoot defaultOpen>
            <Menu.SubmenuTrigger>Move to</Menu.SubmenuTrigger>
            <Menu.Content>
              <Menu.Input aria-label="Find a folder" placeholder="Find a folder" />
              <Menu.Empty>No folders found.</Menu.Empty>
              <Menu.List>
                <Menu.Item>Top level</Menu.Item>
                <Menu.Item>Design</Menu.Item>
                <Menu.Item>Engineering</Menu.Item>
              </Menu.List>
            </Menu.Content>
          </Menu.SubmenuRoot>
        </Menu.FilterProvider>
      </Menu.Content>
    </Menu.Root>
  ),
};

function SortMenu() {
  const [sort, setSort] = useState("updated");
  return (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Sort</Menu.Trigger>
      <Menu.Content>
        <Menu.RadioGroup value={sort} onValueChange={setSort} aria-label="Sort by">
          <Menu.RadioItem value="updated">Last updated</Menu.RadioItem>
          <Menu.RadioItem value="created">Date created</Menu.RadioItem>
          <Menu.RadioItem value="name">Name</Menu.RadioItem>
        </Menu.RadioGroup>
        <Menu.Separator />
        <Menu.LinkItem href="#sorting">About sorting</Menu.LinkItem>
      </Menu.Content>
    </Menu.Root>
  );
}

export const Radio: Story = { render: () => <SortMenu /> };

function FilterCheckboxesMenu() {
  const [slack, setSlack] = useState(true);
  const [schedule, setSchedule] = useState(false);
  const [prOpened, setPrOpened] = useState(true);
  const [issueCreated, setIssueCreated] = useState(false);
  const githubSome = prOpened !== issueCreated;
  const githubAll = prOpened && issueCreated;

  return (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Filter</Menu.Trigger>
      <Menu.Content>
        <Menu.CheckboxItem checked={schedule} onCheckedChange={setSchedule}>
          Schedule
        </Menu.CheckboxItem>
        <Menu.CheckboxItem checked={slack} onCheckedChange={setSlack}>
          Slack
        </Menu.CheckboxItem>
        <Menu.CheckboxItem
          checked={githubAll}
          indeterminate={githubSome}
          onCheckedChange={(checked) => {
            setPrOpened(checked);
            setIssueCreated(checked);
          }}
        >
          GitHub
        </Menu.CheckboxItem>
      </Menu.Content>
    </Menu.Root>
  );
}

export const Checkboxes: Story = { render: () => <FilterCheckboxesMenu /> };
