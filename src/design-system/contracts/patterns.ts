export const patternContracts = {
  appShell: {
    variants: ["desktop-sidebar", "collapsed-sidebar", "mobile-drawer"],
    slots: ["sidebar", "header", "mobile-navigation", "content"],
  },
  pageLayout: {
    variants: ["full-width", "main-plus-rail", "centered-form"],
    slots: ["header", "content", "rail"],
  },
  tablePattern: {
    variants: ["compact", "comfortable", "split-view-source"],
    slots: ["title", "search", "filters", "actions", "table", "footer"],
  },
  formLayout: {
    variants: ["centered-single-column", "sectioned", "in-drawer"],
    slots: ["title", "sections", "footer"],
  },
  detailView: {
    variants: ["stacked", "tabbed", "main-plus-rail"],
    slots: ["summary", "sections", "activity", "rail"],
  },
  statusMessage: {
    variants: ["inline-error", "section-notice", "page-banner", "toast"],
    slots: ["lead", "support", "action"],
  },
  cardGrid: {
    variants: ["two-up", "three-up", "four-up-metrics"],
    slots: ["items"],
  },
  dashboardBlock: {
    variants: ["metric", "alert", "action-prompt", "queue"],
    slots: ["title", "value", "context", "action"],
  },
} as const;

export type PatternContracts = typeof patternContracts;
