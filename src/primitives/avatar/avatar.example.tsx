import { Avatar } from "@greptile/ui";

export function TaskOwners({ photo }: { photo?: string }) {
  return (
    <Avatar.Group>
      <Avatar.Root name="Riley Ortiz" initials="R" src={photo} />
      <Avatar.Root name="Studio agent" initials="S" variant="agent" />
    </Avatar.Group>
  );
}
