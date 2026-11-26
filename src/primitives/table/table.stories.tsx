import { useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import * as Field from "../field/field";
import * as Menu from "../menu/menu";
import { Tooltip } from "../tooltip/tooltip";
import * as Table from "./table";

const members = [
  { name: "Ravina Patel", role: "Owner", lastActive: "Today", runs: 24 },
  { name: "Arian Shah", role: "Admin", lastActive: "Yesterday", runs: 16 },
  { name: "Alex Morgan", role: "Member", lastActive: "Nov 21", runs: 8 },
  { name: "Taylor Lee", role: "Member", lastActive: "Nov 18", runs: 3 },
];

type SortColumn = "name" | "runs";

function MembersTable({
  rows = members,
  interactive = false,
  compact = false,
}: {
  rows?: typeof members;
  interactive?: boolean;
  compact?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [inviteRequested, setInviteRequested] = useState(false);
  const [ownersOnly, setOwnersOnly] = useState(false);
  const [activeOnly, setActiveOnly] = useState(false);
  const [sort, setSort] = useState<{ column: SortColumn; direction: "ascending" | "descending" }>();
  const searchTerm = query.trim().toLowerCase();
  const visible = rows.filter(
    (member) =>
      member.name.toLowerCase().includes(searchTerm) &&
      (!ownersOnly || member.role === "Owner") &&
      (!activeOnly || member.runs >= 12),
  );
  const ordered = sort
    ? visible.sort((a, b) => {
        const order = sort.column === "name" ? a.name.localeCompare(b.name) : a.runs - b.runs;
        return sort.direction === "ascending" ? order : -order;
      })
    : visible;

  function columnSort(column: SortColumn): Table.ColumnHeaderProps["sort"] {
    if (!interactive) return undefined;
    return {
      direction: sort?.column === column ? sort.direction : undefined,
      onToggle: () =>
        setSort((current) => ({
          column,
          direction: current?.column === column && current.direction === "ascending" ? "descending" : "ascending",
        })),
    };
  }

  return (
    <Table.Root
      label="Workspace members"
      search={
        interactive && (
          <Field.Root>
            <Field.Input
              type="search"
              aria-label="Search members"
              placeholder="Search members…"
              value={query}
              onValueChange={setQuery}
            />
          </Field.Root>
        )
      }
      filters={
        interactive && (
          <>
            <Button
              type="button"
              variant={ownersOnly ? "secondary" : "ghost"}
              aria-pressed={ownersOnly}
              onClick={() => setOwnersOnly((value) => !value)}
            >
              Owners
            </Button>
            <Button
              type="button"
              variant={activeOnly ? "secondary" : "ghost"}
              aria-pressed={activeOnly}
              onClick={() => setActiveOnly((value) => !value)}
            >
              High activity
            </Button>
          </>
        )
      }
      actions={
        interactive && (
          <Tooltip content="Export members">
            <Button type="button" variant="ghost" size="icon" aria-label="Export members">
              <ExportIcon />
            </Button>
          </Tooltip>
        )
      }
    >
      <Table.Head>
        <Table.Row>
          <Table.ColumnHeader sort={columnSort("name")}>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Role</Table.ColumnHeader>
          {!compact && <Table.ColumnHeader>Last active</Table.ColumnHeader>}
          <Table.ColumnHeader align="end" sort={columnSort("runs")}>
            Runs
          </Table.ColumnHeader>
          {interactive && <Table.ColumnHeader align="end">Actions</Table.ColumnHeader>}
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {ordered.map((member) => (
          <Table.Row key={member.name}>
            <Table.RowHeader>{member.name}</Table.RowHeader>
            <Table.Cell>{member.role}</Table.Cell>
            {!compact && <Table.Cell>{member.lastActive}</Table.Cell>}
            <Table.Cell align="end">{member.runs}</Table.Cell>
            {interactive && (
              <Table.Cell align="end">
                <Menu.Root>
                  <Menu.Trigger variant="ghost" size="icon" aria-label={`Actions for ${member.name}`}>
                    <MoreIcon />
                  </Menu.Trigger>
                  <Menu.Content align="end">
                    <Menu.Item>Change role</Menu.Item>
                    <Menu.Item>View runs</Menu.Item>
                  </Menu.Content>
                </Menu.Root>
              </Table.Cell>
            )}
          </Table.Row>
        ))}
        {ordered.length === 0 && (
          <Table.Empty
            colSpan={3 + Number(!compact) + Number(interactive)}
            title={rows.length ? "No matching members" : "No members yet"}
            description={
              rows.length
                ? "Try a different search or clear the filters."
                : inviteRequested
                  ? "Invitation requested."
                  : "Invite a teammate to start working together."
            }
            action={
              rows.length ? (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    setQuery("");
                    setOwnersOnly(false);
                    setActiveOnly(false);
                  }}
                >
                  Clear filters
                </Button>
              ) : (
                <Button type="button" variant="green" size="sm" onClick={() => setInviteRequested(true)}>
                  Invite member
                </Button>
              )
            }
          />
        )}
      </Table.Body>
    </Table.Root>
  );
}

function MoreIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="currentColor" className="size-4">
      <circle cx="3.5" cy="8" r="1.25" />
      <circle cx="8" cy="8" r="1.25" />
      <circle cx="12.5" cy="8" r="1.25" />
    </svg>
  );
}

function ExportIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M3 13h10" />
    </svg>
  );
}

export const Default: Story = { render: () => <MembersTable /> };

/** Search, filters, a table action, sortable columns and a Menu of actions on each row. */
export const Controls: Story = { render: () => <MembersTable interactive /> };

export const Empty: Story = { render: () => <MembersTable rows={[]} /> };

export const NarrowViewport: Story = {
  viewport: "mobile",
  render: () => (
    <MembersTable rows={[{ ...members[0], name: "Ravina Patel from the Studio design team" }, ...members.slice(1)]} />
  ),
};

export const ControlsOnMobile: Story = { viewport: "mobile", render: () => <MembersTable interactive compact /> };
