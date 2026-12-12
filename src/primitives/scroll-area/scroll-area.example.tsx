import { ScrollArea } from "@greptile/ui";

export function ProjectList({ items }: { items: string[] }) {
  return (
    <div className="flex max-h-16 w-full max-w-3xs flex-col rounded-lg border border-line bg-surface">
      <ScrollArea fadeEdges>
        <ul className="flex flex-col gap-1 p-2">
          {items.map((item) => (
            <li key={item} className="rounded-md px-2 py-1 text-body text-ink">
              {item}
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
}
