import type { Story } from "../../stories";
import { ChangeComparison } from "./change-comparison";

export const Default: Story = {
  render: () => <ChangeComparison current="Light" proposed="Dark" />,
};

export const Media: Story = {
  render: () => (
    <ChangeComparison
      currentMedia={<BeforePreview />}
      proposedMedia={<AfterPreview />}
      onCurrentOpen={() => {}}
      onCurrentCopy={() => {}}
      onCurrentDownload={() => {}}
      onProposedOpen={() => {}}
      onProposedCopy={() => {}}
      onProposedDownload={() => {}}
      current="Plain filename link in reply"
      proposed="Inline media card with preview"
    />
  ),
};

export const MediaWithReviewActions: Story = {
  render: () => (
    <ChangeComparison
      currentMedia={<BeforePreview />}
      proposedMedia={<AfterPreview />}
      onCurrentOpen={() => {}}
      onCurrentCopy={() => {}}
      onCurrentDownload={() => {}}
      onProposedOpen={() => {}}
      onProposedCopy={() => {}}
      onProposedDownload={() => {}}
      onAccept={() => {}}
      onModify={() => {}}
      current="Plain filename link in reply"
      proposed="Inline media card with preview"
    />
  ),
};

export const MediaOnly: Story = {
  render: () => (
    <ChangeComparison
      currentLabel="Before"
      proposedLabel="After"
      currentMedia={<BeforePreview />}
      proposedMedia={<AfterPreview />}
    />
  ),
};

export const FlatElevation: Story = {
  render: () => (
    <ChangeComparison
      elevation="flat"
      currentMedia={<BeforePreview />}
      proposedMedia={<AfterPreview />}
      onAccept={() => {}}
      onModify={() => {}}
      current="Plain filename link in reply"
      proposed="Inline media card with preview"
    />
  ),
};

export const MediaMobile: Story = {
  render: () => (
    <ChangeComparison
      currentLabel="Before"
      proposedLabel="After"
      currentMedia={<BeforePreview />}
      proposedMedia={<AfterPreview />}
    />
  ),
  viewport: "mobile",
};

function BeforePreview() {
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <title>Before screenshot showing a plain filename link</title>
      <rect x="16" y="20" width="128" height="50" rx="4" vectorEffect="non-scaling-stroke" />
      <path d="M28 45h72" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function AfterPreview() {
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <title>After screenshot showing an inline image preview card</title>
      <rect x="16" y="14" width="128" height="62" rx="4" vectorEffect="non-scaling-stroke" />
      <path d="M16 54h128M28 65h52" vectorEffect="non-scaling-stroke" />
      <path d="m32 46 24-18 18 14 20-12 34 16" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
