// App code outside src/, as in a Next.js app with app/ at the root. The preset and the disable-comment scan cover it.
import { Dialog } from "@base-ui/react/dialog"; // expect: no-restricted-imports
import { Button } from "@greptile/ui";

export default function Page() {
  return (
    <main className="flex flex-col gap-4 p-6">
      <h1 className="text-heading font-semibold text-ink">Projects</h1>
      <Button variant="primary">New project</Button>
      <Dialog.Root />
    </main>
  );
}

// oxlint-disable-next-line greptile-ui/no-bare-input -- expect: disable-comment
export const Upload = () => <input type="file" aria-label="Attachment" />;
export const Blue = () => <p className="text-blue-500" />; // expect: no-unknown-classes
