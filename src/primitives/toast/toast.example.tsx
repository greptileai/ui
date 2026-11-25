"use client";

import { Button, Toast } from "@greptile/ui";

function CopyLink({ url }: { url: string }) {
  const toast = Toast.useToast();
  return (
    <Button onClick={async () => {
      try {
        await navigator.clipboard.writeText(url);
        toast.add({ title: "Link copied", data: { tone: "success" } });
      } catch {
        toast.add({ title: "Could not copy the link", data: { tone: "danger" } });
      }
    }}>Copy link</Button>
  );
}

export function ToastExample({ url }: { url: string }) {
  return <Toast.Root><CopyLink url={url} /></Toast.Root>;
}
