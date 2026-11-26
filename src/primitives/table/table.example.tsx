import type { ReactNode } from "react";
import { Badge, Button, Table } from "@greptile/ui";

export function Example({
  sortByRuns,
  search,
  filters,
  actions,
  rowAction,
}: {
  sortByRuns?: Table.ColumnHeaderProps["sort"];
  search?: ReactNode;
  filters?: ReactNode;
  actions?: ReactNode;
  rowAction?: ReactNode;
}) {
  return (
    <Table.Root label="Workspace members" search={search} filters={filters} actions={actions}>
      <Table.Head>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Role</Table.ColumnHeader>
          <Table.ColumnHeader align="end" sort={sortByRuns}>Runs</Table.ColumnHeader>
          {rowAction && <Table.ColumnHeader align="end">Actions</Table.ColumnHeader>}
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.RowHeader>Ravina Patel</Table.RowHeader>
          <Table.Cell><Badge>Owner</Badge></Table.Cell>
          <Table.Cell align="end">24</Table.Cell>
          {rowAction && <Table.Cell align="end">{rowAction}</Table.Cell>}
        </Table.Row>
      </Table.Body>
    </Table.Root>
  );
}

export function EmptyExample({ openInvite }: { openInvite: () => void }) {
  return (
    <Table.Root label="Workspace members">
      <Table.Head>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Role</Table.ColumnHeader>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Empty
          colSpan={2}
          title="No members yet"
          description="Invite a teammate to start working together."
          action={
            <Button type="button" variant="greptile-green" size="sm" onClick={openInvite}>
              Invite member
            </Button>
          }
        />
      </Table.Body>
    </Table.Root>
  );
}
