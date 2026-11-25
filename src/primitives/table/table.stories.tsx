import type { Story } from "../../stories";
import * as Table from "./table";

const members = [
  { name: "Ravina Patel", role: "Owner", lastActive: "Today", runs: 24 },
  { name: "Arian Shah", role: "Admin", lastActive: "Yesterday", runs: 16 },
  { name: "Alex Morgan", role: "Member", lastActive: "Nov 21", runs: 8 },
  { name: "Taylor Lee", role: "Member", lastActive: "Nov 18", runs: 3 },
];

function MembersTable({ rows = members }: { rows?: typeof members }) {
  return (
    <Table.Root label="Workspace members">
      <Table.Head>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Role</Table.ColumnHeader>
          <Table.ColumnHeader>Last active</Table.ColumnHeader>
          <Table.ColumnHeader align="end">Runs</Table.ColumnHeader>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map(member => (
          <Table.Row key={member.name}>
            <Table.RowHeader>{member.name}</Table.RowHeader>
            <Table.Cell>{member.role}</Table.Cell>
            <Table.Cell>{member.lastActive}</Table.Cell>
            <Table.Cell align="end">{member.runs}</Table.Cell>
          </Table.Row>
        ))}
        {rows.length === 0 && <Table.Row><Table.Cell colSpan={4}>No members yet.</Table.Cell></Table.Row>}
      </Table.Body>
    </Table.Root>
  );
}

export const Default: Story = { render: () => <MembersTable /> };
export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="grid gap-3 rounded-lg bg-table-surface p-4 scheme-light" aria-label="Light">
        <h2 className="text-caption text-table-muted">Light</h2>
        <MembersTable />
      </section>
      <section className="grid gap-3 rounded-lg bg-table-surface p-4 scheme-dark" aria-label="Dark">
        <h2 className="text-caption text-table-muted">Dark</h2>
        <MembersTable />
      </section>
    </div>
  ),
};
export const Empty: Story = { render: () => <MembersTable rows={[]} /> };
export const NarrowViewport: Story = {
  viewport: "mobile",
  render: () => <MembersTable rows={[{ ...members[0], name: "Ravina Patel from the Studio design team" }, ...members.slice(1)]} />,
};
