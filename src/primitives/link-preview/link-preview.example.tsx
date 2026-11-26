import { LinkPreview } from "@greptile/ui";

export function Example({ href, screenshot }: { href: string; screenshot: string }) {
  return (
    <p>
      I deployed the{" "}
      <LinkPreview
        href={href}
        title="Checkout preview"
        description="The new payment step"
        source="Staging"
        media={<img src={screenshot} alt="Checkout page with payment options and an order summary" />}
      >
        checkout changes
      </LinkPreview>{" "}
      to staging.
    </p>
  );
}
