import { useState } from "react";
import type { Story } from "../../stories";
import { CodeInput, type CodeInputProps } from "./code-input";

function Example({ value: initial = "", ...props }: Omit<CodeInputProps, "value" | "onChange" | "onComplete"> & { value?: string }) {
  const [value, setValue] = useState(initial);
  const [completed, setCompleted] = useState("");
  return (
    <form className="w-3xs">
      <CodeInput {...props} name="code" value={value} onChange={setValue} onComplete={setCompleted} />
      {completed && <p className="mt-3 text-body text-ink">Completed: {completed}</p>}
    </form>
  );
}

export const Default: Story = {
  render: () => <Example />,
  play: async (page) => {
    const first = page.getByRole("textbox", { name: "Verification code", exact: true });
    const second = page.getByRole("textbox", { name: "Digit 2 of 6", exact: true });
    const third = page.getByRole("textbox", { name: "Digit 3 of 6", exact: true });
    await first.press("1");
    await page.keyboard.press("2");
    if (!(await third.evaluate((input) => input === document.activeElement))) {
      throw new Error("Typing should advance to the next slot");
    }
    await page.keyboard.press("Backspace");
    if ((await second.inputValue()) !== "" || !(await second.evaluate((input) => input === document.activeElement))) {
      throw new Error("Backspace from an empty slot should clear and focus the previous slot");
    }
    await second.press("1");
    await second.press("Delete");
    if ((await second.inputValue()) !== "") throw new Error("Delete should clear the current slot");
    await first.evaluate((input) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData("text/plain", "123 456");
      input.dispatchEvent(new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData }));
    });
    await page.getByText("Completed: 123456", { exact: true }).waitFor({ timeout: 3000 });
    if ((await page.locator("form").evaluate((form) => new FormData(form as HTMLFormElement).get("code"))) !== "123456") {
      throw new Error("The form should include the complete code");
    }
  },
};

export const Disabled: Story = {
  render: () => <Example value="123" disabled />,
};

export const Invalid: Story = {
  render: () => <Example value="123456" invalid />,
};

export const LongLabel: Story = {
  render: () => <Example label="Verification code sent to your email address to confirm ownership of this account" />,
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size}>
          <p className="mb-2 text-body text-ink">{size}</p>
          <Example label={`Verification code (${size})`} size={size} value="123456" />
        </div>
      ))}
      <div>
        <p className="mb-2 text-body text-ink">Invalid</p>
        <Example label="Rejected verification code" value="123456" invalid />
      </div>
    </div>
  ),
};
