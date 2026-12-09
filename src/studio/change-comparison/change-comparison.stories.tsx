import type { Story } from "../../stories";
import { ChangeComparison } from "./change-comparison";

export const Default: Story = {
  render: () => <ChangeComparison current="Light" proposed="Dark" />,
};
