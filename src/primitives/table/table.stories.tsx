import { useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import * as Table from "./table";

const members = [
  { name: "Ravina Patel", role: "Owner", lastActive: "Today", runs: 24 },
  { name: "Arian Shah", role: "Admin", lastActive: "Yesterday", runs: 16 },
  { name: "Alex Morgan", role: "Member", lastActive: "Nov 21", runs: 8 },
  { name: "Taylor Lee", role: "Member", lastActive: "Nov 18", runs: 3 },
];

type SortColumn = "name" | "runs";

function MembersTable({ rows = members, interactive = false }: { rows?: typeof members; interactive?: boolean }) {
  const [inviteRequested, setInviteRequested] = useState(false);
  const [ownersOnly, setOwnersOnly] = useState(false);
  const [activeOnly, setActiveOnly] = useState(false);
  const [sort, setSort] = useState<{ column: SortColumn; direction: "ascending" | "descending" }>();
  const visible = rows.filter(member => (!ownersOnly || member.role === "Owner") && (!activeOnly || member.runs >= 12));
  const ordered = sort ? visible.sort((a, b) => {
    const order = sort.column === "name" ? a.name.localeCompare(b.name) : a.runs - b.runs;
    return sort.direction === "ascending" ? order : -order;
  }) : visible;

  function columnSort(column: SortColumn): Table.ColumnHeaderProps["sort"] {
    if (!interactive) return undefined;
    return {
      direction: sort?.column === column ? sort.direction : undefined,
      onToggle: () => setSort(current => ({
        column,
        direction: current?.column === column && current.direction === "ascending" ? "descending" : "ascending",
      })),
    };
  }

  return (
    <Table.Root
      label="Workspace members"
      actions={interactive && (
        <>
          <Button type="button" variant={ownersOnly ? "secondary" : "ghost"} size="icon" aria-label="Show owners only" aria-pressed={ownersOnly} onClick={() => setOwnersOnly(value => !value)}>
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" className="size-4">
              <path d="M2.5 3.5h11L9.5 8v4l-3 1V8z" strokeLinejoin="round" />
            </svg>
          </Button>
          <Button type="button" variant={activeOnly ? "secondary" : "ghost"} size="icon" aria-label="Show high activity only" aria-pressed={activeOnly} onClick={() => setActiveOnly(value => !value)}>
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" className="size-4">
              <path d="M1.5 8h3l2-4.5 2 8.5 2-4h4" strokeLinejoin="round" />
            </svg>
          </Button>
        </>
      )}
    >
      <Table.Head>
        <Table.Row>
          <Table.ColumnHeader sort={columnSort("name")}>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Role</Table.ColumnHeader>
          <Table.ColumnHeader>Last active</Table.ColumnHeader>
          <Table.ColumnHeader align="end" sort={columnSort("runs")}>Runs</Table.ColumnHeader>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {ordered.map(member => (
          <Table.Row key={member.name}>
            <Table.RowHeader>{member.name}</Table.RowHeader>
            <Table.Cell>{member.role}</Table.Cell>
            <Table.Cell>{member.lastActive}</Table.Cell>
            <Table.Cell align="end">{member.runs}</Table.Cell>
          </Table.Row>
        ))}
        {ordered.length === 0 && (
          <Table.Empty
            colSpan={4}
            title="No members yet"
            description={inviteRequested ? "Invitation requested." : "Invite a teammate to start working together."}
            action={
              <Button type="button" variant="greptile-green" size="sm" onClick={() => setInviteRequested(true)}>
                Invite member
              </Button>
            }
          />
        )}
      </Table.Body>
    </Table.Root>
  );
}

export const Default: Story = { render: () => <MembersTable /> };

function Themes({ empty = false }: { empty?: boolean }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="grid gap-3 rounded-lg bg-surface-canvas p-4 scheme-light" aria-label="Light">
        <h2 className="text-caption text-surface-content-muted">Light</h2>
        <MembersTable rows={empty ? [] : undefined} interactive={!empty} />
      </section>
      <section className="grid gap-3 rounded-lg bg-surface-canvas p-4 scheme-dark" aria-label="Dark">
        <h2 className="text-caption text-surface-content-muted">Dark</h2>
        <MembersTable rows={empty ? [] : undefined} interactive={!empty} />
      </section>
    </div>
  );
}

export const Studio: Story = { render: () => <Themes /> };
export const Empty: Story = { render: () => <Themes empty /> };
export const NarrowViewport: Story = {
  viewport: "mobile",
  render: () => <MembersTable rows={[{ ...members[0], name: "Ravina Patel from the Studio design team" }, ...members.slice(1)]} />,
};
