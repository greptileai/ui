import type { ComponentType, CSSProperties, ReactNode } from "react";
import { cx } from "../../cx";

export const segmentCount = 14;

export const toneClasses = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
} as const;

/** How full each segment is, from 0 to 100, for a bar `percent` full. */
export const segmentFills = (percent: number) =>
  Array.from({ length: segmentCount }, (_, index) => Math.min(100, Math.max(0, percent * segmentCount - index * 100)));

type ValueText = (formatted: string | null, value: number | null) => ReactNode;

export type SegmentedBarProps = {
  /** The Base UI parts of the Meter or Progress this is inside. */
  parts: {
    Label: ComponentType<{ className: string; children: ReactNode }>;
    Value: ComponentType<{ className: string; children?: ValueText }>;
    Track: ComponentType<{ className: string; "aria-hidden": boolean; children: ReactNode }>;
  };
  label: string;
  /** Replaces the formatted value, such as Progress's pending label. */
  valueText?: ValueText;
  description?: string;
  descriptionId: string;
  /** How full each segment is, from 0 to 100. */
  fills: number[];
  tone: keyof typeof toneClasses;
  /** Pulses the lit segments, while the total is unknown. */
  pending?: boolean;
  /** The segment that takes the accent color instead of the tone. */
  accent?: number;
  caption?: ReactNode;
};

/**
 * What Meter and Progress share inside their Root: the label and description over the bar with the value at the other
 * end, the 14-segment track, and the caption under it. Each keeps its own Base UI parts and props.
 */
export function SegmentedBar({
  parts: { Label, Value, Track },
  label,
  valueText,
  description,
  descriptionId,
  fills,
  tone,
  pending = false,
  accent,
  caption,
}: SegmentedBarProps) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="grid min-w-0 gap-1">
          <Label className="text-body break-words text-ink">{label}</Label>
          {description && (
            <p id={descriptionId} className="text-caption break-words text-ink-muted">
              {description}
            </p>
          )}
        </div>
        <Value className="text-micro text-ink-muted">{valueText}</Value>
      </div>
      <Track aria-hidden className="flex h-4 gap-1">
        {fills.map((fill, index) => (
          <span key={index} className="relative flex-1 rounded-sm bg-surface-muted">
            <span
              data-empty={fill === 0 ? "" : undefined}
              data-pending={pending && fill > 0 ? "" : undefined}
              className={cx(
                "absolute inset-y-0 start-0 w-(--segment-fill) rounded-sm transition-all ease-standard duration-standard motion-reduce:transition-none data-empty:opacity-0 motion-safe:data-pending:animate-pulse",
                index === accent ? "bg-accent" : toneClasses[tone],
              )}
              style={{ "--segment-fill": `${fill}%` } as CSSProperties}
            />
          </span>
        ))}
      </Track>
      {caption && <div className="flex flex-wrap justify-between gap-2 text-caption text-ink-muted">{caption}</div>}
    </>
  );
}
