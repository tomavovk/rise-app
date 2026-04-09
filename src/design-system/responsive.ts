import { alias } from "./tokens/alias";
import { foundation } from "./tokens/foundation";

export const breakpoints = foundation.viewport;

export const mediaQuery = {
  mobileOnly: `(max-width: ${breakpoints.mobile.max}px)`,
  tabletOnly: `(min-width: ${breakpoints.tablet.min}px) and (max-width: ${breakpoints.tablet.max}px)`,
  desktopUp: `(min-width: ${breakpoints.desktop.min}px)`,
  tabletUp: `(min-width: ${breakpoints.tablet.min}px)`,
  desktopDown: `(max-width: ${breakpoints.tablet.max}px)`,
  touch: "(hover: none), (pointer: coarse)",
} as const;

export const responsiveLayout = {
  progression: {
    desktop: "multi-column",
    tablet: "reduced-columns",
    mobile: "stacked",
  },
  pagePadding: alias.layout.pagePadding,
  gridColumns: alias.layout.gridColumns,
  gutter: alias.layout.gutter,
  container: alias.layout.container,
} as const;

export const navigationBehavior = {
  desktop: {
    primaryNav: "full-sidebar",
    topBar: "full",
    pageActions: "page-header-or-toolbar",
  },
  tablet: {
    primaryNav: "collapsed-sidebar-or-icon-rail",
    topBar: "full",
    pageActions: "wrap-or-reduce",
  },
  mobile: {
    primaryNav: "drawer",
    topBar: "minimal",
    pageActions: "primary-visible-secondary-overflow",
  },
} as const;

export const componentResponsiveBehavior = {
  table: {
    desktop: "full-table",
    tablet: "reduce-columns-before-scroll",
    mobile: "simplified-list-or-reduced-table",
  },
  cardGrid: {
    desktop: "multi-column-grid",
    tablet: "reduced-columns",
    mobile: "stacked-cards",
  },
  form: {
    desktop: "multi-column-where-needed",
    tablet: "reduced-columns",
    mobile: "single-column",
  },
  modal: {
    desktop: "standard-modal",
    tablet: "reduced-width-modal",
    mobile: "full-screen-only-if-supported",
  },
  drawer: {
    desktop: "contextual-drawer",
    tablet: "contextual-drawer-if-usable",
    mobile: "prefer-full-screen-detail",
  },
} as const;

export const contentPriority = {
  alwaysVisible: [
    "page-title",
    "primary-context",
    "primary-task-controls",
    "blocking-status",
    "main-record-identity",
    "primary-action",
  ],
  deprioritizeOnSmallerScreens: [
    "secondary-metadata",
    "tertiary-actions",
    "supporting-summaries",
    "wide-auxiliary-panels",
    "low-priority-analytics",
  ],
  canHideCollapseOrMove: [
    "non-critical-side-rail-content",
    "secondary-table-columns",
    "duplicate-explanations",
    "non-critical-utility-actions",
  ],
} as const;

export const responsiveStrategy = {
  staff: {
    default: "desktop-first",
    tablet: "supported-through-reduction",
    mobile: "limited-support",
    mobileFriendlyFlows: [
      "member-lookup",
      "simple-check-in",
      "class-roster-glance",
      "lightweight-alerts",
    ],
    desktopFirstFlows: [
      "member-management",
      "billing-operations",
      "workout-builder",
      "schedule-management",
      "wide-data-tables",
    ],
  },
  member: {
    default: "mobile-first",
    tablet: "enhanced-mobile",
    desktop: "enhanced-mobile",
  },
} as const;
