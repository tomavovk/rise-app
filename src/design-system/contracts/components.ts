export const componentContracts = {
  button: {
    variants: ["primary", "secondary", "ghost"],
    sizes: ["sm", "md", "lg"],
    states: ["default", "hover", "pressed", "focus", "disabled", "loading"],
  },
  iconButton: {
    variants: ["ghost", "subtle", "filled"],
    sizes: ["sm", "md", "lg"],
    states: ["default", "hover", "pressed", "focus", "disabled", "loading"],
  },
  input: {
    variants: ["text", "number", "search"],
    sizes: ["sm", "md", "lg"],
    states: ["default", "hover", "focus", "filled", "error", "disabled"],
  },
  textarea: {
    variants: ["default", "resizable"],
    sizes: ["md", "lg"],
    states: ["default", "hover", "focus", "error", "disabled"],
  },
  select: {
    variants: ["single", "searchable", "multi"],
    sizes: ["sm", "md", "lg"],
    states: ["default", "hover", "focus", "open", "selected", "error", "disabled"],
  },
  table: {
    variants: ["compact", "comfortable"],
    states: ["default", "hover", "selected", "loading", "empty", "filtered-empty", "error"],
  },
  modal: {
    variants: ["confirm", "form", "large-flow"],
    sizes: ["sm", "md", "lg"],
    states: ["default", "loading", "error"],
  },
  drawer: {
    variants: ["detail", "edit"],
    sizes: ["default", "wide"],
    states: ["default", "loading", "error"],
  },
  navItem: {
    variants: ["sidebar-item", "topbar-action", "subnav-item"],
    states: ["default", "hover", "active", "focus", "disabled"],
  },
  checkbox: {
    variants: ["default", "indeterminate"],
    states: ["unchecked", "checked", "indeterminate", "focus", "disabled", "error"],
  },
  radio: {
    variants: ["default"],
    states: ["unchecked", "checked", "focus", "disabled", "error"],
  },
  toggle: {
    variants: ["default"],
    states: ["off", "on", "focus", "disabled"],
  },
  badge: {
    variants: ["neutral", "info", "success", "warning", "danger"],
    sizes: ["sm", "md"],
    states: ["default"],
  },
  card: {
    variants: ["base", "interactive", "stat", "list"],
    states: ["default", "hover", "selected", "disabled"],
  },
  tabs: {
    variants: ["pill"],
    sizes: ["default"],
    states: ["default", "hover", "active", "focus", "disabled"],
  },
  tooltip: {
    variants: ["informational"],
    states: ["hidden", "visible"],
  },
  loadingState: {
    variants: ["button-loading", "inline-spinner", "table-skeleton", "card-skeleton"],
    states: ["loading"],
  },
  emptyState: {
    variants: ["page-empty", "section-empty", "table-empty", "filtered-empty"],
    states: ["default"],
  },
} as const;

export type ComponentContracts = typeof componentContracts;
