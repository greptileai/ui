"use client";

import type { ReactNode } from "react";
import { Button, Toast } from "@greptile/ui";

/** Once, around the whole app, such as in the root layout. */
export function Providers({ children }: { children: ReactNode }) {
  return <Toast.Root>{children}</Toast.Root>;
}

/** Anywhere inside it. */
export function CopyLinkButton({ url }: { url: string }) {
  const toast = Toast.useToast();
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      toast.add({ title: "Link copied", data: { tone: "success" } });
    } catch {
      toast.add({ title: "Couldn't copy the link", data: { tone: "danger" } });
    }
  }
  return <Button onClick={copy}>Copy link</Button>;
}
