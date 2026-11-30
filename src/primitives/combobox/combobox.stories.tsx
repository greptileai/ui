import type { Story } from "../../stories";
import * as Field from "../field/field";
import * as Combobox from "./combobox";

type Repository = { value: string; label: string };

const repositories: Repository[] = [
  { value: "studio", label: "greptile/studio" },
  { value: "ui", label: "greptile/ui" },
  { value: "api", label: "greptile/api" },
  { value: "docs", label: "greptile/docs" },
  { value: "billing", label: "greptile/billing" },
];

function Example({
  label = "Repository",
  items = repositories,
  defaultValue = null,
  disabled = false,
  invalid = false,
  error,
}: {
  label?: string;
  items?: Repository[];
  defaultValue?: Repository | null;
  disabled?: boolean;
  invalid?: boolean;
  error?: string;
}) {
  return (
    <div className="w-3xs">
      <Field.Root name="repository" disabled={disabled} invalid={invalid}>
        <Field.Label>{label}</Field.Label>
        <Combobox.Root items={items} defaultValue={defaultValue}>
          <Combobox.Input placeholder="Find a repository" />
          <Combobox.Content>
            <Combobox.Empty>No repositories found.</Combobox.Empty>
            <Combobox.List>
              {(item: Repository) => (
                <Combobox.Item key={item.value} value={item}>
                  {item.label}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Content>
        </Combobox.Root>
        <Field.Description>The agent reads this repository's code.</Field.Description>
        <Field.Error>{error}</Field.Error>
      </Field.Root>
    </div>
  );
}

export const Default: Story = { render: () => <Example /> };

export const Disabled: Story = { render: () => <Example defaultValue={repositories[1]} disabled /> };

export const Invalid: Story = {
  render: () => <Example invalid error="Choose a repository before starting the run." />,
};

export const LongLabel: Story = {
  render: () => {
    const long = { value: "monorepo", label: "greptile/checkout-order-summary-promo-code-experiments-monorepo" };
    return <Example label="Repository the agent reads and opens pull requests against" items={[...repositories, long]} defaultValue={long} />;
  },
};
