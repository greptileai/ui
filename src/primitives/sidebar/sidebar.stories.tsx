import {
  AppWindowIcon,
  BellIcon,
  CaretLeftIcon,
  ChatCircleIcon,
  CreditCardIcon,
  FolderPlusIcon,
  GearIcon,
  NotePencilIcon,
  PlusIcon,
  RobotIcon,
  PaletteIcon,
  UserIcon,
  UsersIcon,
} from "@phosphor-icons/react/ssr";
import { useId, useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import * as Field from "../field/field";
import * as Menu from "../menu/menu";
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

const frameClasses = "flex h-dvh w-3xs flex-col border-e border-line bg-surface p-2";

type Product = "Code" | "Bots" | "Apps";

function CodeRows() {
  return (
    <>
      <Sidebar.Action href="#new" icon={icon(NotePencilIcon)}>
        New session
      </Sidebar.Action>
      <Section name="Pinned">
        <Sidebar.Row href="#s1" current>
          Fix the checkout retry loop
        </Sidebar.Row>
        <Sidebar.Row href="#s2">Migrate the billing service to the new payments provider</Sidebar.Row>
      </Section>
      <Section
        name="Recent"
        actions={
          <Button variant="ghost" size="icon" aria-label="New folder">
            {icon(FolderPlusIcon)}
          </Button>
        }
      >
        <Sidebar.Folder label="Launch" defaultOpen>
          <Sidebar.Row href="#s5">Draft the launch email</Sidebar.Row>
          <Sidebar.Row href="#s6">Pricing page copy</Sidebar.Row>
        </Sidebar.Folder>
        <Sidebar.Row href="#s3">Update billing copy</Sidebar.Row>
        <Sidebar.Row href="#s4">Investigate flaky deploys</Sidebar.Row>
      </Section>
    </>
  );
}

function BotRows() {
  return (
    <>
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
        <Sidebar.Row href="#b3" icon={icon(RobotIcon)} detail="Triages new issues">
          Triage
        </Sidebar.Row>
      </Sidebar.List>
    </>
  );
}

function AppRows() {
  return (
    <>
      <Sidebar.Action href="#new-app" icon={icon(PlusIcon)}>
        New app
      </Sidebar.Action>
      <Sidebar.SectionLabel>Published apps</Sidebar.SectionLabel>
      <Sidebar.List as="nav" aria-label="Published apps">
        <Sidebar.Row href="#a1" icon={icon(AppWindowIcon)} detail="status.example.com" current>
          Status page
        </Sidebar.Row>
        <Sidebar.Row href="#a2" icon={icon(AppWindowIcon)} detail="Internal">
          Billing dashboard
        </Sidebar.Row>
      </Sidebar.List>
      <Sidebar.SectionLabel>Drafts</Sidebar.SectionLabel>
      <Sidebar.List as="nav" aria-label="Draft apps">
        <Sidebar.Row href="#a3" icon={icon(AppWindowIcon)}>
          Launch countdown
        </Sidebar.Row>
      </Sidebar.List>
    </>
  );
}

function ProductSidebar({ initial }: { initial: Product }) {
  const [product, setProduct] = useState<Product>(initial);
  return (
    <div className={frameClasses}>
      <Sidebar.Root>
        <Sidebar.Header
          title={
            <Sidebar.Switcher label={product}>
              <Menu.RadioGroup value={product} onValueChange={(value: Product) => setProduct(value)}>
                {(["Code", "Bots", "Apps"] as const).map((name) => (
                  <Menu.RadioItem key={name} value={name} closeOnClick>
                    {name}
                  </Menu.RadioItem>
                ))}
              </Menu.RadioGroup>
            </Sidebar.Switcher>
          }
          actions={
            product === "Code" && (
              <Button variant="ghost" size="icon" aria-label="Settings">
                {icon(GearIcon)}
              </Button>
            )
          }
        />
        {product === "Code" ? <CodeRows /> : product === "Bots" ? <BotRows /> : <AppRows />}
      </Sidebar.Root>
    </div>
  );
}

export const Default: Story = { render: () => <ProductSidebar initial="Code" /> };

export const Code: Story = { render: () => <ProductSidebar initial="Code" /> };

export const Bots: Story = { render: () => <ProductSidebar initial="Bots" /> };

export const Apps: Story = { render: () => <ProductSidebar initial="Apps" /> };

export const PlainHeader: Story = {
  render: () => (
    <div className={frameClasses}>
      <Sidebar.Root>
        <Sidebar.Header title="Sessions" />
        <Sidebar.SectionLabel>Recent</Sidebar.SectionLabel>
        <Sidebar.List>
          <Sidebar.Row detail="Draft">Billing update</Sidebar.Row>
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
    <div className={frameClasses}>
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
          <Sidebar.Row href="#notifications" icon={icon(BellIcon)}>
            Notifications
          </Sidebar.Row>
          <Sidebar.Row href="#appearance" icon={icon(PaletteIcon)}>
            Appearance
          </Sidebar.Row>
        </Sidebar.List>
        <Sidebar.SectionLabel>Organization</Sidebar.SectionLabel>
        <Sidebar.List as="nav" aria-label="Organization settings">
          <Sidebar.Row href="#members" icon={icon(UsersIcon)}>
            Members
          </Sidebar.Row>
          <Sidebar.Row href="#billing" icon={icon(CreditCardIcon)} detail="Pro plan">
            Billing
          </Sidebar.Row>
          <Sidebar.Row href="#search" icon={icon(GearIcon)} detail="Account · Notifications">
            Email notifications
          </Sidebar.Row>
        </Sidebar.List>
      </Sidebar.Root>
    </div>
  ),
};

export const Folders: Story = {
  render: () => (
    <div className={frameClasses}>
      <Sidebar.Root>
        <Sidebar.Header title="Code" />
        <Sidebar.SectionLabel>Recent</Sidebar.SectionLabel>
        <Sidebar.List as="nav" aria-label="Folders and sessions">
          <Sidebar.Folder label="Launch" defaultOpen>
            <Sidebar.Row href="#f1" current>
              Draft the launch email
            </Sidebar.Row>
            <Sidebar.Row href="#f2">Pricing page copy</Sidebar.Row>
            <Sidebar.Folder label="Assets" defaultOpen>
              <Sidebar.Row href="#f3">Hero illustrations</Sidebar.Row>
              <Sidebar.Row href="#f4">Social preview cards</Sidebar.Row>
            </Sidebar.Folder>
          </Sidebar.Folder>
          <Sidebar.Folder label="Archive">
            <Sidebar.Row href="#f5">Old migration notes</Sidebar.Row>
          </Sidebar.Folder>
          <Sidebar.Folder label="Design system audit and token alignment notes">
            <Sidebar.Row href="#f6">Spacing scale</Sidebar.Row>
          </Sidebar.Folder>
          <Sidebar.Folder
            editing
            label={<Field.Input size="compact" aria-label="Folder name" defaultValue="Q4 planning" />}
          />
          <Sidebar.Row href="#f7">Investigate flaky deploys</Sidebar.Row>
        </Sidebar.List>
      </Sidebar.Root>
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div className="flex w-3xs flex-col p-2">
      <Sidebar.List aria-busy>
        <Sidebar.PendingRow icon="square" />
        <Sidebar.PendingRow icon="circle" />
        <Sidebar.PendingRow />
      </Sidebar.List>
    </div>
  ),
};

export const MobileSections: Story = { viewport: "mobile", render: () => <SettingsSections /> };
