import { CheckIcon, CircleNotchIcon, CompassIcon, WarningCircleIcon } from "@phosphor-icons/react/ssr";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import { Icon } from "../icon/icon";
import * as FullScreenSheet from "./full-screen-sheet";

export const Default: Story = {
  render: () => (
    <FullScreenSheet.Root title="Sign in" description="Continue to your account.">
      <Button>Continue with email</Button>
    </FullScreenSheet.Root>
  ),
};

export const Success: Story = {
  render: () => (
    <FullScreenSheet.Root
      tone="success"
      title="Connection complete"
      description="Your account is ready to use."
      icon={<Icon icon={CheckIcon} tone="success" size="2xl" weight="bold" />}
    >
      <div className="flex justify-center"><Button>Continue</Button></div>
    </FullScreenSheet.Root>
  ),
};

export const Error: Story = {
  render: () => (
    <FullScreenSheet.Root
      tone="error"
      title="Couldn’t connect"
      description="Check your connection and try again."
      icon={<Icon icon={WarningCircleIcon} tone="danger" size="2xl" weight="bold" />}
    >
      <div className="flex justify-center"><Button>Try again</Button></div>
    </FullScreenSheet.Root>
  ),
};

export const Waiting: Story = {
  render: () => (
    <FullScreenSheet.Root
      tone="waiting"
      title="Connecting your account"
      description="You can return to the app once the connection is complete."
      icon={<Icon icon={CircleNotchIcon} tone="info" size="2xl" weight="bold" />}
    />
  ),
};

export const NotFound: Story = {
  viewport: "mobile",
  render: () => (
    <FullScreenSheet.Root
      tone="not-found"
      title="Page not found"
      description="Check the address and try again."
      icon={<Icon icon={CompassIcon} tone="muted" size="2xl" weight="bold" />}
    />
  ),
};
