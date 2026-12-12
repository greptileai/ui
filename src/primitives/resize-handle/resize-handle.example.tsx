"use client";

import { useState, type CSSProperties } from "react";
import { ResizeHandle } from "@greptile/ui";

export function ResizableSidebar() {
  const [width, setWidth] = useState(200);
  return (
    <div className="flex gap-2">
      <aside
        id="example-sidebar"
        className="relative w-(--pane-width) shrink-0 bg-surface-muted p-4"
        style={{ "--pane-width": `${width}px` } as CSSProperties}
      >
        Files
        <ResizeHandle
          aria-label="Resize files sidebar"
          aria-controls="example-sidebar"
          value={width}
          min={120}
          max={320}
          defaultValue={200}
          onResize={setWidth}
        />
      </aside>
      <div className="p-4">Preview</div>
    </div>
  );
}

export function CoordinatedGlowRails() {
  const [width, setWidth] = useState(200);
  const [headerHighlighted, setHeaderHighlighted] = useState(false);
  const [bodyHighlighted, setBodyHighlighted] = useState(false);
  return (
    <div className="flex max-w-sm flex-col gap-1">
      <div className="flex justify-end bg-surface-muted">
        <div className="relative w-(--pane-width) p-4" style={{ "--pane-width": `${width}px` } as CSSProperties}>
          Tools
          <ResizeHandle
            aria-label="Resize tools from header"
            aria-controls="example-tools"
            edge="start"
            variant="glow"
            value={width}
            min={120}
            max={320}
            defaultValue={200}
            onResize={setWidth}
            onHighlightChange={setHeaderHighlighted}
            active={bodyHighlighted}
          />
        </div>
      </div>
      <div className="flex justify-end bg-surface-muted">
        <div id="example-tools" className="relative min-h-16 w-(--pane-width) p-4" style={{ "--pane-width": `${width}px` } as CSSProperties}>
          Tool output
          <ResizeHandle
            aria-label="Resize tools from body"
            aria-controls="example-tools"
            edge="start"
            variant="glow"
            value={width}
            min={120}
            max={320}
            defaultValue={200}
            onResize={setWidth}
            onHighlightChange={setBodyHighlighted}
            active={headerHighlighted}
          />
        </div>
      </div>
    </div>
  );
}
