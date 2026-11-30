"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ReactNode } from "react";
import * as Menu from "../menu/menu";

type Workspace = {
  /** Identifies the workspace in `value` and `onValueChange`. */
  id: string;
  /** The workspace's name. Without an `avatar`, its first two initials stand in for one. */
  name: string;
  /** A short line under the current workspace's name, such as "12 teammates". */
  detail?: string;
  /** A decorative workspace logo or avatar, in a 24px circle. Defaults to initials. */
  avatar?: ReactNode;
};

function WorkspaceMark({ name, avatar }: Pick<Workspace, "name" | "avatar">) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join("").toUpperCase();
  return (
    <span aria-hidden className="inline-flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-muted text-micro font-medium text-ink">
      {avatar ?? initials}
    </span>
  );
}

function CaretIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" className="size-4">
      <path d="M8 3v10M3 8h10" />
    </svg>
  );
}

export type WorkspaceSwitcherProps = {
  /** The workspaces the user can switch to, in the order they're listed. */
  options: readonly Workspace[];
  /** The `id` of the current workspace, shown in the trigger and checked in the list. */
  value: string;
  /** Runs with the `id` of the workspace the user picks. The list closes and focus returns to the trigger. */
  onValueChange: (value: string) => void;
  /**
   * Adds a "Create workspace" row at the end of the list that runs this. Leave it out to hide the row.
   * @default undefined
   */
  onCreate?: () => void;
  /**
   * Whether the list starts open.
   * @default false
   */
  defaultOpen?: boolean;
};

/**
 * A workspace selector that shows the current workspace and opens a list of the others.
 *
 * Use when:
 * - switching the workspace that scopes the current app
 * - offering a create-workspace action alongside the list
 *
 * Don't use when:
 * - choosing a value in a form or a filter, such as a status or an owner: use Select
 * - actions on the current workspace, such as Rename or Leave: use Menu
 *
 * @kind layout
 */
export function WorkspaceSwitcher({ options, value, onValueChange, onCreate, defaultOpen = false }: WorkspaceSwitcherProps) {
  const current = options.find(workspace => workspace.id === value);

  return (
    <Menu.Root defaultOpen={defaultOpen}>
      <BaseMenu.Trigger className="flex w-full max-w-sm items-center justify-between gap-2 rounded-md border border-line bg-surface px-4 py-3 text-start text-body text-ink shadow-surface-raised outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus">
        <span className="flex min-w-0 items-center gap-2">
          {current && <WorkspaceMark name={current.name} avatar={current.avatar} />}
          <span className="grid min-w-0">
            <span className="truncate">{current?.name ?? "Choose a workspace"}</span>
            {current?.detail && <span className="truncate text-micro text-ink-muted">{current.detail}</span>}
          </span>
        </span>
        <CaretIcon />
      </BaseMenu.Trigger>
      <Menu.Content>
        <Menu.RadioGroup value={value} onValueChange={next => onValueChange(String(next))}>
          {options.map(workspace => (
            <Menu.RadioItem key={workspace.id} value={workspace.id} label={workspace.name} closeOnClick>
              <WorkspaceMark name={workspace.name} avatar={workspace.avatar} />
              <span className="min-w-0 wrap-break-word">{workspace.name}</span>
            </Menu.RadioItem>
          ))}
        </Menu.RadioGroup>
        {onCreate && (
          <>
            <Menu.Separator />
            <Menu.Item onClick={onCreate}>
              <span aria-hidden className="inline-flex size-6 shrink-0 items-center justify-center">
                <PlusIcon />
              </span>
              Create workspace
            </Menu.Item>
          </>
        )}
      </Menu.Content>
    </Menu.Root>
  );
}
