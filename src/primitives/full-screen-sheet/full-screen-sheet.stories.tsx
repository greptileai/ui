import { CheckIcon, CircleNotchIcon, CompassIcon, WarningCircleIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import { Icon } from "../icon/icon";
import * as FullScreenSheet from "./full-screen-sheet";

export const Default: Story = {
  render: () => (
    <FullScreenSheet.Root title="Sign in" description="Continue to your account.">
      <Button>Continue with email</Button>
    </FullScreenSheet.Root>
  ),
  play: async (page) => {
    const canvas = "[data-screen-sheet-wireframe] canvas";
    const root = page.locator("html");
    const classes = await root.getAttribute("class") ?? "";
    const scheme = classes.includes("scheme-dark") ? "dark" : "light";
    const opposite = scheme === "dark" ? "light" : "dark";
    const artwork = page.locator(canvas);
    try {
      await page.emulateMedia({ reducedMotion: "reduce" });
      const ink = await artwork.evaluate((element: HTMLCanvasElement) => element.getContext("2d")?.strokeStyle);
      await root.evaluate((element, next) => {
        element.classList.remove("scheme-light", "scheme-dark");
        element.classList.add(next);
      }, `scheme-${opposite}`);
      await page.waitForFunction(({ canvas, ink }) => {
        const element = document.querySelector<HTMLCanvasElement>(canvas);
        return element?.getContext("2d")?.strokeStyle !== ink;
      }, { canvas, ink });
      await root.evaluate((element) => {
        element.classList.remove("scheme-light", "scheme-dark");
        element.classList.add("scheme-light-dark");
      });
      await page.waitForFunction(({ canvas, ink }) => {
        const element = document.querySelector<HTMLCanvasElement>(canvas);
        return element?.getContext("2d")?.strokeStyle === ink;
      }, { canvas, ink });
      await page.emulateMedia({ colorScheme: opposite });
      await page.waitForFunction(({ canvas, ink }) => {
        const element = document.querySelector<HTMLCanvasElement>(canvas);
        return element?.getContext("2d")?.strokeStyle !== ink;
      }, { canvas, ink });
      const still = await artwork.evaluate((element: HTMLCanvasElement) => element.toDataURL());
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.waitForFunction(({ canvas, still }) => {
        const element = document.querySelector<HTMLCanvasElement>(canvas);
        return element?.toDataURL() !== still;
      }, { canvas, still });
    } finally {
      await root.evaluate((element, original) => element.setAttribute("class", original), classes);
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: null });
    }
  },
};

export const Success: Story = {
  render: () => (
    <FullScreenSheet.Root
      tone="success"
      title="Connection complete"
      description="Your account is ready to use."
      icon={<Icon icon={CheckIcon} tone="success" size="2xl" weight="bold" />}
    >
      <div className="flex justify-center"><Button>Continue</Button></div>
    </FullScreenSheet.Root>
  ),
  play: async (page) => {
    if (await page.locator("[data-screen-sheet-wireframe]").count()) throw new globalThis.Error("The success sheet should not render a wireframe");
  },
};

export const Error: Story = {
  render: () => (
    <FullScreenSheet.Root
      tone="error"
      title="Couldn’t connect"
      description="Check your connection and try again."
      icon={<Icon icon={WarningCircleIcon} tone="danger" size="2xl" weight="bold" />}
    >
      <div className="flex justify-center"><Button>Try again</Button></div>
    </FullScreenSheet.Root>
  ),
};

export const Waiting: Story = {
  render: () => (
    <FullScreenSheet.Root
      tone="waiting"
      title="Connecting your account"
      description="You can return to the app once the connection is complete."
      icon={<Icon icon={CircleNotchIcon} tone="info" size="2xl" weight="bold" />}
    />
  ),
};

export const StartupError: Story = {
  render: () => (
    <FullScreenSheet.Root
      tone="error"
      palette="startup"
      title="Couldn’t start"
      description="Open the app again to retry."
      chrome={<div className="absolute start-4 top-4 text-caption text-ink-muted">Desktop preview</div>}
    />
  ),
};

export const Onboarding: Story = {
  render: () => (
    <FullScreenSheet.Root tone="onboarding" title="Set up your organization" description="Choose a name to get started.">
      <div className="flex justify-center"><Button>Continue</Button></div>
    </FullScreenSheet.Root>
  ),
};

export const Closing: Story = {
  render: () => (
    <FullScreenSheet.Root tone="closing" title="You’re all set" description="Studio is ready to open." />
  ),
};

export const PanelError: Story = {
  render: () => (
    <div className="h-dvh">
      <div className="flex h-1/3 max-w-sm flex-col">
        <FullScreenSheet.Root tone="panel-error" title="Couldn’t open this panel" description="Try again in a moment.">
          <div className="flex justify-center"><Button>Try again</Button></div>
        </FullScreenSheet.Root>
      </div>
    </div>
  ),
};

function ToneChangePreview() {
  const [waiting, setWaiting] = useState(false);
  return (
    <FullScreenSheet.Root tone={waiting ? "waiting" : "sign-in"} title="Connecting">
      <div className="flex justify-center"><Button onClick={() => setWaiting(true)}>Start connection</Button></div>
    </FullScreenSheet.Root>
  );
}

export const ToneChange: Story = {
  render: () => <ToneChangePreview />,
  play: async (page) => {
    const canvas = "[data-screen-sheet-wireframe] canvas";
    try {
      await page.emulateMedia({ reducedMotion: "reduce" });
      const ink = await page.locator(canvas).evaluate((element: HTMLCanvasElement) => element.getContext("2d")?.strokeStyle);
      await page.getByRole("button", { name: "Start connection" }).click();
      await page.waitForFunction(({ canvas, ink }) => {
        const element = document.querySelector<HTMLCanvasElement>(canvas);
        return element?.getContext("2d")?.strokeStyle !== ink;
      }, { canvas, ink });
    } finally {
      await page.emulateMedia({ reducedMotion: null });
    }
  },
};

export const CustomLayout: Story = {
  render: () => (
    <main className="relative isolate flex min-h-dvh items-center justify-center">
      <FullScreenSheet.Backdrop hideWireframe />
      <h1 className="text-h1">Choose a repository</h1>
    </main>
  ),
  play: async (page) => {
    if (await page.locator("[data-screen-sheet-wireframe]").count()) throw new globalThis.Error("The custom backdrop should not render a wireframe");
  },
};

export const NotFound: Story = {
  viewport: "mobile",
  render: () => (
    <FullScreenSheet.Root
      tone="not-found"
      title="Page not found"
      description="Check the address and try again."
      icon={<Icon icon={CompassIcon} tone="muted" size="2xl" weight="bold" />}
    />
  ),
};
