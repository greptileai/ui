import type { ReactElement } from "react";

export type Story = { render: () => ReactElement; viewport?: "mobile" };
