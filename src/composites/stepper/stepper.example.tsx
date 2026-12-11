import { Stepper } from "@greptile/ui";

const steps = [
  { value: "general", label: "General" },
  { value: "repositories", label: "Repositories" },
  { value: "setup", label: "Setup" },
  { value: "advanced", label: "Advanced" },
];

export function EnvironmentSteps({ current, completed }: { current?: string; completed: number }) {
  return <Stepper label="Environment creation steps" steps={steps} current={current} completed={completed} />;
}
