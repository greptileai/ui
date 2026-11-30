import { Field, InputGroup } from "@greptile/ui";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/ssr";

export function RepositoryFields({ urlError }: { urlError: string | null }) {
  return (
    <div className="flex flex-col gap-4">
      <Field.Root name="query">
        <Field.Label>Search repositories</Field.Label>
        <InputGroup.Root>
          <InputGroup.Addon>
            <MagnifyingGlassIcon aria-hidden weight="bold" className="size-4" />
          </InputGroup.Addon>
          <InputGroup.Input type="search" placeholder="greptile/ui" />
        </InputGroup.Root>
      </Field.Root>
      <Field.Root name="webhookUrl" invalid={urlError !== null}>
        <Field.Label>Webhook URL</Field.Label>
        <InputGroup.Root>
          <InputGroup.Addon>https://</InputGroup.Addon>
          <InputGroup.Input placeholder="hooks.example.com/greptile" />
        </InputGroup.Root>
        <Field.Description>We send a request here when a review finishes.</Field.Description>
        <Field.Error>{urlError}</Field.Error>
      </Field.Root>
    </div>
  );
}
