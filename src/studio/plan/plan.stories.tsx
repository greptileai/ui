import type { Story } from "../../stories";
import { Plan, type PlanProps } from "./plan";

const titles = [
  "Verify older automation events and identify the missing provider data",
  "Implement a compatible fix and run focused validation",
  "Capture before-and-after screenshots and open the PR",
];

function steps(states: PlanProps["steps"][number]["state"][]): PlanProps["steps"] {
  return states.map((state, index) => ({ id: String(index), title: titles[index] ?? `Step ${index + 1}`, state }));
}

export const Default: Story = { render: () => <Plan steps={steps(["complete", "working", "idle"])} /> };

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <Plan steps={steps(["idle", "idle", "idle"])} />
      <Plan steps={steps(["complete", "working", "idle"])} />
      <Plan steps={steps(["complete", "complete", "complete"])} />
      <Plan steps={steps(["complete", "working"])} note="Later steps weren't sent." />
      <Plan steps={steps(["complete", "complete"])} note="Later steps weren't sent." />
    </div>
  ),
};

export const FlatElevation: Story = {
  render: () => <Plan elevation="flat" steps={steps(["complete", "working", "idle"])} />,
};

export const LongContent: Story = {
  render: () => (
    <Plan
      title="Plan for src/app/checkout/components/OrderSummaryPromoCodeField.tsx"
      steps={[
        { id: "read", title: "Read src/app/checkout/components/OrderSummaryPromoCodeField.tsx and its validation helpers", state: "complete" },
        { id: "fix", title: "Replace the promo code field's validation so codes with trailing spaces are accepted", state: "working" },
        { id: "pull-request", title: "Open a pull request", state: "idle" },
      ]}
    />
  ),
  viewport: "mobile",
};
