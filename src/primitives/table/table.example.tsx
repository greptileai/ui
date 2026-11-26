"use client";

import { Badge, Button, Field, Menu, Table } from "@greptile/ui";

type Member = { id: string; name: string; role: string; runs: number };

/** The app filters and sorts `members`; the table shows them and reports what people asked for. */
export function MembersTable({
  members,
  query,
  onQueryChange,
  runsOrder,
  onSortByRuns,
  onChangeRole,
  onInvite,
}: {
  members: Member[];
  query: string;
  onQueryChange: (query: string) => void;
  runsOrder?: "ascending" | "descending";
  onSortByRuns: () => void;
  onChangeRole: (id: string) => void;
  onInvite: () => void;
}) {
  return (
    <Table.Root
      label="Workspace members"
      search={
        <Field.Root>
          <Field.Input type="search" aria-label="Search members" value={query} onValueChange={onQueryChange} />
        </Field.Root>
      }
    >
      <Table.Head>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Role</Table.ColumnHeader>
          <Table.ColumnHeader align="end" sort={{ direction: runsOrder, onToggle: onSortByRuns }}>
            Runs
          </Table.ColumnHeader>
          <Table.ColumnHeader align="end">Actions</Table.ColumnHeader>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {members.map((member) => (
          <Table.Row key={member.id}>
            <Table.RowHeader>{member.name}</Table.RowHeader>
            <Table.Cell>
              <Badge>{member.role}</Badge>
            </Table.Cell>
            <Table.Cell align="end">{member.runs}</Table.Cell>
            <Table.Cell align="end">
              <Menu.Root>
                <Menu.Trigger variant="ghost" size="icon" aria-label={`Actions for ${member.name}`}>
                  <MoreIcon />
                </Menu.Trigger>
                <Menu.Content align="end">
                  <Menu.Item onClick={() => onChangeRole(member.id)}>Change role</Menu.Item>
                </Menu.Content>
              </Menu.Root>
            </Table.Cell>
          </Table.Row>
        ))}
        {members.length === 0 && (
          <Table.Empty
            colSpan={4}
            title={query ? "No matching members" : "No members yet"}
            description={query ? "Try a different search." : "Invite a teammate to start working together."}
            action={
              query ? (
                <Button size="sm" onClick={() => onQueryChange("")}>
                  Clear search
                </Button>
              ) : (
                <Button variant="green" size="sm" onClick={onInvite}>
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
