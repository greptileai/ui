import { Badge, Table } from "@greptile/ui";

export function Example() {
  return (
    <Table.Root label="Workspace members">
      <Table.Head>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Role</Table.ColumnHeader>
          <Table.ColumnHeader align="end">Runs</Table.ColumnHeader>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.RowHeader>Ravina Patel</Table.RowHeader>
          <Table.Cell><Badge>Owner</Badge></Table.Cell>
          <Table.Cell align="end">24</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  );
}
