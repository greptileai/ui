import { Swatch } from "@greptile/ui";

export function MessageColor({
  colors,
  onAdd,
}: {
  colors: { id: string; label: string; color: string }[];
  onAdd: () => void;
}) {
  return (
    <Swatch.Root
      aria-label="Message color"
      defaultValue="default"
      action={<Swatch.Add aria-label="Add custom color" onClick={onAdd} />}
    >
      <Swatch.Item value="default" aria-label="Default" />
      {colors.map(({ id, label, color }) => (
        <Swatch.Item key={id} value={id} aria-label={label} color={color} />
      ))}
    </Swatch.Root>
  );
}
