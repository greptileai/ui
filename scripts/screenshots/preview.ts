// One image for a story that changed: a grid with a row per color scheme it changed in and a column for before and
// after, with a box around every area that differs. compare.ts makes one per changed story, so the comment shows each
// change in a single image.
import type { Page } from "playwright";

/** Matches the story page's device pixel ratio, so labels and boxes keep their size next to the screenshots. */
const scale = 2;

export type PreviewRow = { label: string; before?: Buffer; after?: Buffer };

/**
 * Draws the grid in the page's canvas. A story that's new has no before column and one that's gone has no after
 * column. Returns the PNG, its width in CSS pixels, and how many pixels differ.
 */
export async function preview(page: Page, rows: PreviewRow[]) {
  const result = await page.evaluate(
    async ({ rows, scale }) => {
      const load = (b64: string | null) =>
        b64
          ? new Promise<HTMLImageElement>((done, fail) => {
              const img = new Image();
              img.onload = () => done(img);
              img.onerror = fail;
              img.src = `data:image/png;base64,${b64}`;
            })
          : Promise.resolve(null);
      const loaded = await Promise.all(
        rows.map(async (row) => ({ label: row.label, before: await load(row.before), after: await load(row.after) })),
      );
      const columns = (["before", "after"] as const).filter((side) => loaded.some((row) => row[side]));
      const widthOf = (side: "before" | "after") => Math.max(0, ...loaded.map((row) => row[side]?.width ?? 0));
      const heightOf = (row: (typeof loaded)[number]) => Math.max(row.before?.height ?? 0, row.after?.height ?? 0);

      /** Boxes around what differs between two images: grid cells holding a changed pixel, with touching cells joined. */
      const diff = (a: HTMLImageElement, b: HTMLImageElement) => {
        const width = Math.max(a.width, b.width);
        const height = Math.max(a.height, b.height);
        const pixels = (img: HTMLImageElement) => {
          const ctx = new OffscreenCanvas(width, height).getContext("2d")!;
          ctx.drawImage(img, 0, 0);
          return ctx.getImageData(0, 0, width, height).data;
        };
        const [pa, pb] = [pixels(a), pixels(b)];
        const cell = 16 * scale;
        const cols = Math.ceil(width / cell);
        const rowCount = Math.ceil(height / cell);
        const marked = new Uint8Array(cols * rowCount);
        let changed = 0;
        for (let y = 0; y < height; y++)
          for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4;
            // Any difference counts: a story is changed when its image differs at all, and rendering is deterministic.
            if ([0, 1, 2, 3].some((c) => pa[i + c] !== pb[i + c])) {
              changed++;
              marked[Math.floor(y / cell) * cols + Math.floor(x / cell)] = 1;
            }
          }
        const boxes: { x: number; y: number; w: number; h: number }[] = [];
        const seen = new Uint8Array(marked.length);
        for (let start = 0; start < marked.length; start++) {
          if (!marked[start] || seen[start]) continue;
          let [x0, y0, x1, y1] = [cols, rowCount, 0, 0];
          const stack = [start];
          seen[start] = 1;
          while (stack.length) {
            const at = stack.pop()!;
            const [cx, cy] = [at % cols, Math.floor(at / cols)];
            [x0, y0, x1, y1] = [Math.min(x0, cx), Math.min(y0, cy), Math.max(x1, cx), Math.max(y1, cy)];
            for (let dy = -1; dy <= 1; dy++)
              for (let dx = -1; dx <= 1; dx++) {
                const [nx, ny] = [cx + dx, cy + dy];
                const next = ny * cols + nx;
                if (nx >= 0 && ny >= 0 && nx < cols && ny < rowCount && marked[next] && !seen[next]) {
                  seen[next] = 1;
                  stack.push(next);
                }
              }
          }
          boxes.push({ x: x0 * cell, y: y0 * cell, w: (x1 - x0 + 1) * cell, h: (y1 - y0 + 1) * cell });
        }
        return { boxes, changed };
      };

      const gap = 12 * scale;
      const label = 24 * scale;
      const lefts = columns.map((_, i) => columns.slice(0, i).reduce((x, side) => x + widthOf(side) + gap, 0));
      const canvas = document.createElement("canvas");
      canvas.width = lefts.at(-1)! + widthOf(columns.at(-1)!);
      canvas.height = label + loaded.reduce((h, row) => h + label + heightOf(row) + gap, 0) - gap;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `600 ${13 * scale}px system-ui, sans-serif`;
      ctx.textBaseline = "middle";
      const write = (text: string, x: number, y: number) => {
        ctx.fillStyle = "#555555";
        ctx.fillText(text, x + 2 * scale, y + label / 2);
      };
      columns.forEach((side, i) => write(side === "before" ? "Before" : "After", lefts[i], 0));

      let top = label;
      let changed = 0;
      for (const row of loaded) {
        write(row.label, 0, top);
        top += label;
        const found = row.before && row.after ? diff(row.before, row.after) : undefined;
        changed += found ? found.changed : (row.before ?? row.after)!.width * (row.before ?? row.after)!.height;
        columns.forEach((side, i) => {
          const img = row[side];
          ctx.fillStyle = "#e5e5e5";
          ctx.fillRect(lefts[i], top, widthOf(side), heightOf(row));
          if (!img) return;
          ctx.drawImage(img, lefts[i], top);
          ctx.strokeStyle = "#ff00d4";
          ctx.lineWidth = 2 * scale;
          const inset = ctx.lineWidth / 2;
          for (const box of found?.boxes ?? []) {
            const w = Math.min(box.w, img.width - box.x) - inset * 2;
            const h = Math.min(box.h, img.height - box.y) - inset * 2;
            if (w > 0 && h > 0) ctx.strokeRect(lefts[i] + box.x + inset, top + box.y + inset, w, h);
          }
        });
        top += heightOf(row) + gap;
      }
      return { png: canvas.toDataURL("image/png").split(",")[1], width: canvas.width / scale, changed };
    },
    {
      rows: rows.map((row) => ({
        label: row.label,
        before: row.before?.toString("base64") ?? null,
        after: row.after?.toString("base64") ?? null,
      })),
      scale,
    },
  );
  return { png: Buffer.from(result.png, "base64"), width: result.width, changed: result.changed };
}
