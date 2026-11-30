import { Radio } from "@greptile/ui";

export function DigestFrequency() {
  return (
    <Radio.Root aria-label="Digest frequency" name="frequency" defaultValue="weekly">
      <Radio.Item value="daily" label="Daily" />
      <Radio.Item value="weekly" label="Weekly" />
    </Radio.Root>
  );
}
