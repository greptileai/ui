import type { Story } from "../../stories";
import { EnvironmentSteps } from "./stepper.example";
import { Stepper } from "./stepper";

export const Default: Story = {
  render: () => <EnvironmentSteps current="general" completed={0} />,
};

export const InProgress: Story = {
  render: () => <EnvironmentSteps current="setup" completed={2} />,
};

export const Complete: Story = {
  render: () => <EnvironmentSteps completed={4} />,
};

export const Empty: Story = {
  render: () => <Stepper label="Environment creation steps" steps={[]} completed={0} />,
};

export const NarrowViewport: Story = {
  viewport: "mobile",
  render: () => (
    <Stepper
      label="Environment creation steps"
      steps={[
        { value: "general", label: "General" },
        { value: "permissions", label: "Repository permissions and access settings for the environment" },
        { value: "setup", label: "Setup" },
        { value: "advanced", label: "Advanced" },
      ]}
      current="permissions"
      completed={1}
    />
  ),
};
