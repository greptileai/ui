import type { Story } from "../../stories";
import { LinkPreview } from "./link-preview";

function Reply({ open, long = false }: { open?: "website" | "pull-request"; long?: boolean }) {
  return (
    <p className="max-w-md p-4 text-body text-ink">
      I added an example to{" "}
      <LinkPreview
        href="https://github.com/greptileai/ui/pull/47"
        title={
          long
            ? "Add inline tool calls, artifacts, and handoffs to agent chat, with previews of images and websites the agent made"
            : "Tool calls, artifacts, and handoffs"
        }
        description={long ? "greptileai/ui · #47 · feature/agent-chat-results-with-tool-calls-artifacts-and-handoffs" : "greptileai/ui · #47"}
        source="github.com"
        defaultOpen={open === "pull-request"}
      >
        PR #47
      </LinkPreview>{" "}
      and shared the{" "}
      <LinkPreview
        href="https://example.com/field-notes"
        title="Field Notes"
        description="Weekend in the Dolomites"
        source="example.com"
        media={<SitePreview />}
        defaultOpen={open === "website"}
      >
        website preview
      </LinkPreview>
      .
    </p>
  );
}

export const Open: Story = { render: () => <Reply open="website" /> };

/** A preview without media: the title and detail alone. */
export const Compact: Story = { render: () => <Reply open="pull-request" /> };

export const LongContent: Story = { render: () => <Reply open="pull-request" long /> };

export const NarrowViewport: Story = { render: () => <Reply open="website" />, viewport: "mobile" };

/** A sample website screenshot for the stories, drawn in the preview's ink. An app passes an `<img>` of the real page. */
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
