import { Plan } from "@greptile/ui/studio";

export function Example() {
  return (
    <Plan
      steps={[
        { id: "read", title: "Read the checkout flow", state: "complete" },
        { id: "fix", title: "Fix the promo code validation", state: "working" },
        { id: "pull-request", title: "Open a pull request", state: "idle" },
      ]}
    />
  );
}
