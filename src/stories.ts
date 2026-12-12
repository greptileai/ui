import type { Page } from "playwright";
import type { ReactElement } from "react";

export type Story = { render: () => ReactElement; viewport?: "mobile"; play?: (page: Page) => Promise<void> };
