import type { Story } from "../../stories";
import * as Field from "../field/field";
import { Switch } from "../switch/switch";
import * as Fieldset from "./fieldset";

function Notifications({ disabled }: { disabled?: boolean }) {
  return (
    <div className="max-w-sm">
      <Fieldset.Root disabled={disabled}>
        <Fieldset.Legend>Notifications</Fieldset.Legend>
        <Field.Root name="email">
          <Field.Label>Email address</Field.Label>
          <Field.Input defaultValue="ada@example.com" />
        </Field.Root>
        <Field.Root name="weekly">
          <Switch label="Weekly summary" defaultChecked />
        </Field.Root>
      </Fieldset.Root>
    </div>
  );
}

export const Default: Story = { render: () => <Notifications /> };

export const Disabled: Story = { render: () => <Notifications disabled /> };
