import { useState, type CSSProperties } from "react";
import type { Story } from "../../stories";
import { CoordinatedGlowRails, ResizableSidebar } from "./resize-handle.example";
import { ResizeHandle, type ResizeHandleProps } from "./resize-handle";

export const Default: Story = { render: () => <ResizableSidebar /> };

function StackedPanes() {
  const [height, setHeight] = useState(100);
  return (
    <div className="flex max-w-sm flex-col">
      <div
        id="story-bots"
        className="h-(--pane-height) bg-surface-muted p-4"
        style={{ "--pane-height": `${height}px` } as CSSProperties}
      >
        Bots
      </div>
      <ResizeHandle
        aria-label="Resize bots list"
        aria-controls="story-bots"
        orientation="horizontal"
        value={height}
        min={60}
        max={180}
        onResize={setHeight}
        onReset={() => setHeight(100)}
      />
      <div className="bg-surface-muted p-4">Sessions</div>
    </div>
  );
}

export const Horizontal: Story = { render: () => <StackedPanes /> };

function CoordinatedRails() {
  const [width, setWidth] = useState(200);
  const [headerDragging, setHeaderDragging] = useState(false);
  const [bodyDragging, setBodyDragging] = useState(false);
  const [committed, setCommitted] = useState(200);
  return (
    <div className="flex max-w-sm flex-col gap-1">
      <div className="flex justify-end bg-surface-muted">
        <div className="relative w-(--pane-width) p-4" style={{ "--pane-width": `${width}px` } as CSSProperties}>
          Tools
          <ResizeHandle
            aria-label="Resize tools from header"
            aria-controls="story-tools"
            edge="start"
            value={width}
            min={120}
            max={320}
            defaultValue={200}
            onResize={setWidth}
            onResizeCommit={(_, { rawValue }) => setCommitted(rawValue)}
            onDragStateChange={setHeaderDragging}
            active={bodyDragging}
          />
        </div>
      </div>
      <div className="flex justify-end bg-surface-muted">
        <div
          id="story-tools"
          className="relative min-h-16 w-(--pane-width) p-4"
          style={{ "--pane-width": `${width}px` } as CSSProperties}
        >
          Tool output
          <ResizeHandle
            aria-label="Resize tools from body"
            aria-controls="story-tools"
            edge="start"
            value={width}
            min={120}
            max={320}
            defaultValue={200}
            onResize={setWidth}
            onResizeCommit={(_, { rawValue }) => setCommitted(rawValue)}
            onDragStateChange={setBodyDragging}
            active={headerDragging}
            showGrip
          />
        </div>
      </div>
      <p>Committed: {committed}</p>
    </div>
  );
}

export const Coordinated: Story = { render: () => <CoordinatedRails /> };

export const CoordinatedGlow: Story = { render: () => <CoordinatedGlowRails /> };

function ResizableRail({ variant, active }: Pick<ResizeHandleProps, "variant" | "active">) {
  const [width, setWidth] = useState(192);
  return (
    <div className="flex gap-2">
      <div
        id="story-active-rail"
        className="relative w-(--pane-width) bg-surface-muted p-4"
        style={{ "--pane-width": `${width}px` } as CSSProperties}
      >
        Files
        <ResizeHandle
          aria-label="Resize files sidebar"
          aria-controls="story-active-rail"
          variant={variant}
          value={width}
          min={120}
          max={320}
          onResize={setWidth}
          active={active}
        />
      </div>
      <div className="p-4">Preview</div>
    </div>
  );
}

export const ActiveGlow: Story = { render: () => <ResizableRail variant="glow" active /> };

export const ActiveHairline: Story = { render: () => <ResizableRail variant="hairline" active /> };

export const HoverHairline: Story = {
  render: () => <ResizableRail variant="hairline" />,
  play: async (page) => {
    const handle = page.getByRole("separator", { name: "Resize files sidebar" });
    const rail = await handle.locator("span").elementHandle();
    await page.mouse.move(0, 0);
    await page.waitForFunction((element) => getComputedStyle(element).opacity === "0", rail);
    await handle.hover();
    await page.waitForFunction((element) => getComputedStyle(element).opacity === "1", rail);
    await page.waitForFunction((element) => element.getBoundingClientRect().width === 0.5, rail);
    await page.waitForFunction((element) => {
      const panel = element.closest("#story-active-rail");
      if (!panel) return false;
      const { top, bottom } = element.getBoundingClientRect();
      const panelRect = panel.getBoundingClientRect();
      return Math.abs(top - panelRect.top) <= 0.5 && Math.abs(bottom - panelRect.bottom) <= 0.5;
    }, rail);
    await page.waitForFunction((element) => {
      const { backgroundColor, backgroundImage } = getComputedStyle(element);
      return backgroundImage === "none" && backgroundColor.startsWith("rgb(");
    }, rail);
    await page.mouse.move(0, 0);
    await page.waitForFunction((element) => getComputedStyle(element).opacity === "0", rail);
  },
};
