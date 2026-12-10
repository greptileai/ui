import type { Story } from "../../stories";
import { MediaImage } from "./media-image";

/** A stand-in landscape, inline so the story needs no network. */
const landscape = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#5882ff"/><circle cx="120" cy="28" r="12" fill="#c5ffd6"/><path d="M0 90 50 40l30 30 20-20 60 40z" fill="#1f3a8a"/></svg>',
)}`;

export const Default: Story = {
  render: () => (
    <div className="aspect-16/9 w-full max-w-3xs overflow-hidden rounded-lg">
      <MediaImage alt="Mountain lake at sunrise" src={landscape} lazy={false} />
    </div>
  ),
};

/** No URL yet, as while an image is still being generated: the shine holds the frame. */
export const Loading: Story = {
  render: () => (
    <div className="aspect-16/9 w-full max-w-3xs overflow-hidden rounded-lg">
      <MediaImage alt="Mountain lake at sunrise" />
    </div>
  ),
};

/** An image that fails to load, showing the muted fallback frame. */
const broken = "data:image/png;base64,AA==";

/** Sits in text at its own size, such as an image from an untrusted host in a Markdown reply. */
export const Intrinsic: Story = {
  render: () => (
    <p className="max-w-sm text-body text-ink">
      Here is the screenshot:
      <MediaImage alt="Mountain lake at sunrise" src={landscape} layout="intrinsic" fit="contain" lazy={false} noReferrer />
    </p>
  ),
};

/** Failed image URL, showing the broken-image placeholder instead of an empty frame. */
export const Failed: Story = {
  render: () => (
    <div className="aspect-16/9 w-full max-w-3xs overflow-hidden rounded-lg">
      <MediaImage alt="Mountain lake at sunrise" src={broken} lazy={false} />
    </div>
  ),
};
