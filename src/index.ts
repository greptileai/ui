// No "use client" here: each component module declares its own, so server components can import from this file
// and render client parts (`<Dialog.Root>`) and server-safe ones (Badge, Alert) alike.
// Multi-part components are module namespaces, as in @base-ui/react, so each part is its own client reference.

// Composites: standard patterns assembled from primitives.
export { ConfirmDialog, type ConfirmDialogProps } from "./composites/confirm-dialog/confirm-dialog";

// Primitives: styled Base UI parts and presentational elements.
export * as Alert from "./primitives/alert/alert";
export * as AlertDialog from "./primitives/alert-dialog/alert-dialog";
export { Badge, type BadgeProps } from "./primitives/badge/badge";
export { Button, type ButtonLook, type ButtonProps } from "./primitives/button/button";
export { Checkbox, type CheckboxProps } from "./primitives/checkbox/checkbox";
export * as Dialog from "./primitives/dialog/dialog";
export * as Drawer from "./primitives/drawer/drawer";
export * as Field from "./primitives/field/field";
export * as Menu from "./primitives/menu/menu";
export * as Popover from "./primitives/popover/popover";
export * as Select from "./primitives/select/select";
export { Switch, type SwitchProps } from "./primitives/switch/switch";
export * as Tabs from "./primitives/tabs/tabs";
export { Tooltip, type TooltipProps } from "./primitives/tooltip/tooltip";
