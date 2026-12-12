import {
  AppWindowIcon,
  CaretLeftIcon,
  ChatCircleIcon,
  FolderPlusIcon,
  GearIcon,
  NotePencilIcon,
  PlusIcon,
  RobotIcon,
  UserIcon,
} from "@phosphor-icons/react/ssr";
import { useId, useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import * as Sidebar from "./sidebar";

const icon = (Glyph: typeof ChatCircleIcon) => <Glyph aria-hidden className="size-4" />;

function Section({ name, children, actions }: { name: string; children: React.ReactNode; actions?: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  const id = useId();
  return (
    <section aria-label={name} className="flex min-w-0 flex-col">
      <Sidebar.SectionLabel expanded={open} onExpandedChange={setOpen} aria-controls={id} actions={actions}>
        {name}
      </Sidebar.SectionLabel>
      <div id={id} hidden={!open}>
        <Sidebar.List as="nav" aria-label={`${name} sessions`}>
          {children}
        </Sidebar.List>
      </div>
    </section>
  );
}

function CodeSidebar() {
  return (
    <div className="flex h-dvh w-3xs flex-col border-e border-line bg-surface p-2">
      <Sidebar.Root>
        <Sidebar.Header
          title="Code"
          actions={
            <Button variant="ghost" size="icon" aria-label="Settings">
              {icon(GearIcon)}
            </Button>
          }
        />
        <Sidebar.Action href="#new" icon={icon(NotePencilIcon)}>
          New session
        </Sidebar.Action>
        <Section name="Pinned">
          <Sidebar.Row href="#s1" icon={icon(ChatCircleIcon)} current>
            Fix the checkout retry loop
          </Sidebar.Row>
          <Sidebar.Row href="#s2" icon={icon(ChatCircleIcon)}>
            Migrate the billing service to the new payments provider
          </Sidebar.Row>
        </Section>
        <Section
          name="Recent"
          actions={
            <Button variant="ghost" size="icon" aria-label="New folder">
              {icon(FolderPlusIcon)}
            </Button>
          }
        >
          <Sidebar.Row href="#s3" icon={icon(ChatCircleIcon)}>
            Update billing copy
          </Sidebar.Row>
          <Sidebar.Row href="#s4" icon={icon(ChatCircleIcon)}>
            Draft the launch email
          </Sidebar.Row>
        </Section>
      </Sidebar.Root>
    </div>
  );
}

export const Default: Story = { render: () => <CodeSidebar /> };

export const Bots: Story = {
  render: () => (
    <div className="flex w-3xs flex-col p-2">
      <Sidebar.Root>
        <Sidebar.Header title="Bots" />
        <Sidebar.Action onClick={() => {}} icon={icon(PlusIcon)}>
          Create bot
        </Sidebar.Action>
        <Sidebar.SectionLabel>Bots</Sidebar.SectionLabel>
        <Sidebar.List as="nav" aria-label="Bots">
          <Sidebar.Row href="#b1" icon={icon(RobotIcon)} detail="Reviews every pull request" current>
            Reviewer
          </Sidebar.Row>
          <Sidebar.Row href="#b2" icon={icon(RobotIcon)} detail="Answers support questions in Slack">
            Support
          </Sidebar.Row>
        </Sidebar.List>
        <Sidebar.SectionLabel>Published apps</Sidebar.SectionLabel>
        <Sidebar.List as="nav" aria-label="Published apps">
          <Sidebar.Row href="#a1" icon={icon(AppWindowIcon)}>
            status.example.com
          </Sidebar.Row>
          <Sidebar.Row onClick={() => {}} icon={icon(AppWindowIcon)} aria-label="App details for Draft dashboard">
            Draft dashboard
          </Sidebar.Row>
        </Sidebar.List>
      </Sidebar.Root>
    </div>
  ),
};

function SettingsSections() {
  const [current, setCurrent] = useState("Profile");
  return (
    <Sidebar.List as="nav" aria-label="Bot settings sections" mobileLayout="row">
      {["Profile", "Instructions", "Integrations", "Schedule", "Usage and billing", "Danger zone"].map((name) => (
        <Sidebar.Row key={name} onClick={() => setCurrent(name)} current={current === name}>
          {name}
        </Sidebar.Row>
      ))}
    </Sidebar.List>
  );
}

export const Settings: Story = {
  render: () => (
    <div className="flex w-3xs flex-col p-2">
      <Sidebar.Root>
        <Sidebar.Header
          title={
            <Button variant="ghost" size="sm">
              <CaretLeftIcon aria-hidden className="size-4" />
              Back
            </Button>
          }
        />
        <Sidebar.SectionLabel>Account</Sidebar.SectionLabel>
        <Sidebar.List as="nav" aria-label="Account settings">
          <Sidebar.Row href="#profile" icon={icon(UserIcon)} current>
            Profile
          </Sidebar.Row>
          <Sidebar.Row href="#search" icon={icon(GearIcon)} detail="Account · Notifications">
            Email notifications
          </Sidebar.Row>
        </Sidebar.List>
        <Sidebar.SectionLabel>Loading</Sidebar.SectionLabel>
        <Sidebar.List aria-busy>
          <Sidebar.PendingRow icon="square" />
          <Sidebar.PendingRow icon="circle" />
          <Sidebar.PendingRow />
        </Sidebar.List>
      </Sidebar.Root>
    </div>
  ),
};

export const MobileSections: Story = { viewport: "mobile", render: () => <SettingsSections /> };
