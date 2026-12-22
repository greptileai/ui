import { FullScreenSheet, InlineLink } from "@greptile/ui";

export function ConnectionComplete({ homeUrl }: { homeUrl: string }) {
  return (
    <FullScreenSheet.Root tone="success" title="Connection complete" description="Your account is ready to use.">
      <InlineLink href={homeUrl}>Continue</InlineLink>
    </FullScreenSheet.Root>
  );
}
