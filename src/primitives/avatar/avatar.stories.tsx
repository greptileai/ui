import type { Story } from "../../stories";
import * as Avatar from "./avatar";

/** A stand-in photo: a head and shoulders, inline so the story needs no network. */
const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><rect width="56" height="56" fill="#5882ff"/><circle cx="28" cy="22" r="10" fill="#c5ffd6"/><path d="M8 56c2-12 10-18 20-18s18 6 20 18z" fill="#c5ffd6"/></svg>',
)}`;

/** An image that never loads, so its initials stay. */
const broken = "data:image/png;base64,AA==";

export const Default: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      <Avatar.Root name="Riley Ortiz" initials="R" />
      <Avatar.Root name="Studio agent" initials="S" variant="agent" />
      <Avatar.Group>
        <Avatar.Root name="Jordan Lane" initials="J" />
        <Avatar.Root name="Ashley Brooks" initials="A" />
        <Avatar.Root name="Riley Ortiz" initials="R" />
      </Avatar.Group>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      <Avatar.Root name="Riley Ortiz" initials="R" size="sm" />
      <Avatar.Root name="Riley Ortiz" initials="R" size="md" />
      <Avatar.Root name="Riley Ortiz" initials="R" size="lg" />
      <Avatar.Root name="Studio agent" initials="S" variant="agent" size="sm" src={photo} />
      <Avatar.Root name="Studio agent" initials="S" variant="agent" size="lg" src={photo} />
    </div>
  ),
};

export const Image: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      <Avatar.Root name="Riley Ortiz" initials="R" src={photo} />
      <Avatar.Root name="Jordan Lane" initials="JL" src={broken} />
      <Avatar.Group>
        <Avatar.Root name="Riley Ortiz" initials="R" src={photo} />
        <Avatar.Root name="Studio agent" initials="S" variant="agent" />
        <Avatar.Root name="Jordan Lane" initials="JL" src={broken} />
      </Avatar.Group>
    </div>
  ),
};
