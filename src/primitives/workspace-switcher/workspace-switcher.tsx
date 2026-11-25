"use client";

import { Button } from "@base-ui/react/button";
import { Collapsible } from "@base-ui/react/collapsible";
import { CaretDownIcon, CheckIcon, PlusIcon } from "@phosphor-icons/react";
import { useRef, useState, type ReactNode } from "react";

type Workspace = {
  id: string;
  name: string;
  detail?: string;
  /** A decorative workspace logo or avatar. Defaults to initials. */
  avatar?: ReactNode;
};

function WorkspaceMark({ name, avatar }: Pick<Workspace, "name" | "avatar">) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join("").toUpperCase();
  return (
    <span aria-hidden className="inline-flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-menu-hover text-control-compact font-medium text-field-ink">
      {avatar ?? initials}
    </span>
  );
}

export type WorkspaceSwitcherProps = {
  options: readonly Workspace[];
  value: string;
  onValueChange: (value: string) => void;
  onCreate?: () => void;
  defaultOpen?: boolean;
};

/**
 * A workspace selector that expands in place and displays the current workspace.
 *
 * Use when:
 * - switching the workspace that scopes the current app
 * - offering a create-workspace action alongside the list
 *
 * @kind layout
 */
export function WorkspaceSwitcher({ options, value, onValueChange, onCreate, defaultOpen = false }: WorkspaceSwitcherProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(defaultOpen);
  const current = options.find(workspace => workspace.id === value);

  function close() {
    triggerRef.current?.focus();
    setOpen(false);
  }

  return (
    <Collapsible.Root open={open} onOpenChange={setOpen} className="w-full max-w-sm rounded-menu bg-workspace-switcher-surface text-field-ink shadow-surface-raised">
      <Collapsible.Trigger ref={triggerRef} className="flex w-full items-center justify-between gap-2 rounded-menu px-4 py-3 text-start text-field-value outline-none focus-visible:ring-1 focus-visible:ring-field-focus">
        <span className="flex min-w-0 items-center gap-2">
          {current && <WorkspaceMark name={current.name} avatar={current.avatar} />}
          <span className="grid min-w-0">
            <span className="truncate">{current?.name ?? "Choose a workspace"}</span>
            {current?.detail && <span className="truncate text-field-message text-field-muted">{current.detail}</span>}
          </span>
        </span>
        <CaretDownIcon aria-hidden className="size-4 shrink-0" />
      </Collapsible.Trigger>
      <Collapsible.Panel className="grid max-h-workspaces gap-1 overflow-y-auto px-2 pb-2">
        {options.map(workspace => (
          <Button
            key={workspace.id}
            type="button"
            aria-current={workspace.id === value ? "true" : undefined}
            data-selected={workspace.id === value ? "" : undefined}
            onClick={() => { close(); onValueChange(workspace.id); }}
            className="flex min-h-8 items-center gap-2 rounded-sm px-2 py-1 text-start text-field-value outline-none hover:bg-menu-hover focus-visible:ring-1 focus-visible:ring-field-focus data-selected:bg-menu-hover"
          >
            <WorkspaceMark name={workspace.name} avatar={workspace.avatar} />
            <span className="min-w-0 break-words">{workspace.name}</span>
            {workspace.id === value && <CheckIcon aria-hidden className="size-3 shrink-0" />}
          </Button>
        ))}
        {onCreate && (
          <Button type="button" onClick={() => { close(); onCreate(); }} className="flex min-h-8 items-center gap-2 rounded-sm px-2 text-field-value text-field-ink outline-none hover:bg-menu-hover focus-visible:ring-1 focus-visible:ring-field-focus">
            <span aria-hidden className="inline-flex size-6 shrink-0 items-center justify-center">
              <PlusIcon className="size-4" />
            </span>
            Create workspace
          </Button>
        )}
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
