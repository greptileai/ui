import type { Story } from "../../stories";
import { ArtifactCard } from "./artifact-card";

export const Default: Story = {
  render: () => <ArtifactCard kind="code" title="Checkout refresh" description="3 files updated" onOpen={() => {}} />,
};

export const Kinds: Story = {
  render: () => (
    <div className="grid gap-4">
      <ArtifactCard kind="code" title="Checkout refresh" description="3 files updated" onOpen={() => {}} />
      <ArtifactCard kind="image" title="Checkout flow.png" description="Image · 1280 × 800" onOpen={() => {}} />
      <ArtifactCard kind="video" title="Checkout walkthrough.mp4" description="Video · 0:24" onOpen={() => {}} />
      <ArtifactCard kind="preview" title="Live checkout preview" description="Ready to explore" onOpen={() => {}} />
      <ArtifactCard kind="document" title="Implementation notes" description="Updated just now" />
    </div>
  ),
};

export const Media: Story = {
  render: () => (
    <div className="grid gap-4">
      <ArtifactCard
        kind="image"
        title="Alpine lake.png"
        description="Image · 1280 × 720"
        media={<Landscape />}
        onOpen={() => {}}
        onCopy={() => {}}
        onDownload={() => {}}
      />
      <ArtifactCard
        kind="video"
        title="Checkout walkthrough.mp4"
        description="Video · 0:24"
        media={<VideoPreview />}
        onOpen={() => {}}
        onCopy={() => {}}
        onDownload={() => {}}
      />
      <ArtifactCard kind="preview" title="Field Notes" description="Website preview" media={<SitePreview />} onOpen={() => {}} />
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <ArtifactCard
      kind="preview"
      title="checkout-order-summary-and-payment-confirmation.staging.example.com"
      description="Website preview · deployed from feature/checkout-order-summary-and-payment-confirmation"
      media={<SitePreview />}
      onOpen={() => {}}
    />
  ),
  viewport: "mobile",
};

/** A sample photo for the stories, drawn in the card's ink. An app passes an `<img>` of the real artifact. */
function Landscape() {
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <title>A rowboat on a lake below mountains</title>
      <circle cx="124" cy="22" r="7" vectorEffect="non-scaling-stroke" />
      <path d="M0 62 36 24l24 22 20-16 22 18 14-12 44 26M0 62h160M20 74h20M100 80h28M120 70h16M66 70h24l-4 5H70Z" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** A sample website screenshot for the stories. An app passes an `<img>` of the real page, or an `<iframe>`. */
function SitePreview() {
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <title>The Field Notes website, with a post about a weekend in the Dolomites</title>
      <path d="M0 14h160M12 7h24M112 7h36M12 26h72M12 33h48" vectorEffect="non-scaling-stroke" />
      <rect x="12" y="42" width="136" height="40" rx="2" vectorEffect="non-scaling-stroke" />
      <path d="m12 72 30-20 18 14 16-10 24 16 14-8 34 14" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** A sample `<video>` element for the stories, using an inline poster so it renders without external network traffic. */
const videoPoster = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" fill="none" stroke="#64748b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="12" width="136" height="66" rx="3"/><circle cx="80" cy="45" r="14"/><path d="m76 39 11 6-11 6Z" fill="#64748b"/></svg>',
)}`;

function VideoPreview() {
  return (
    <video controls muted playsInline preload="none" poster={videoPoster} aria-label="Checkout walkthrough video">
      <track kind="captions" />
    </video>
  );
}

/** An image artifact while generating or loading, showing the sweeping shine placeholder. */
export const ImageLoading: Story = {
  render: () => <ArtifactCard kind="image" title="Mountain lake at sunrise" description="Generating image" loading />,
};

export const FlatElevation: Story = {
  render: () => (
    <ArtifactCard
      kind="image"
      title="Alpine lake.png"
      description="Image · 1280 × 720"
      elevation="flat"
      media={<Landscape />}
      onOpen={() => {}}
    />
  ),
};
