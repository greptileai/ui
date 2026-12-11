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
