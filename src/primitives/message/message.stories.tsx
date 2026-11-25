import type { Story } from "../../stories";
import { Message } from "./message";

export const Default: Story = {
  render: () => (
    <div className="grid gap-4">
      <Message author="user">Give checkout a calmer, clearer flow.</Message>
      <Message author="assistant" name="Studio" time={<time>Just now</time>}>
        I simplified the flow and kept the important details in view.
      </Message>
      <Message author="assistant" name="Studio" state="streaming" status="Updating checkout…">
        I’m simplifying the flow and checking the updated layout.
      </Message>
      <Message author="assistant" name="Studio" state="error">
        I could not finish that request. Your work is saved.
      </Message>
    </div>
  ),
};
