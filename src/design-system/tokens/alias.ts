import { foundation } from "./foundation";
import { semantic } from "./semantic";

export const alias = {
  border: {
    control: {
      default: {
        width: foundation.border.width.sm,
        style: foundation.border.style.default,
        color: semantic.color.border.subtle,
      },
      focus: {
        width: foundation.border.width.sm,
        style: foundation.border.style.default,
        color: semantic.color.border.focus,
      },
      error: {
        width: foundation.border.width.sm,
        style: foundation.border.style.default,
        color: semantic.color.border.danger,
      },
    },
    container: {
      default: {
        width: foundation.border.width.sm,
        style: foundation.border.style.default,
        color: semantic.color.border.default,
      },
      strong: {
        width: foundation.border.width.sm,
        style: foundation.border.style.default,
        color: semantic.color.border.strong,
      },
    },
    selection: {
      width: foundation.border.width.sm,
      style: foundation.border.style.default,
      color: semantic.color.border.focus,
    },
  },
  shadow: {
    card: foundation.shadow[1],
    dropdown: foundation.shadow[2],
    modal: foundation.shadow[2],
    focus: foundation.shadow.innerFocus,
  },
  interaction: {
    opacity: {
      disabled: 0.4,
      loadingContent: 0,
    },
    focusRing: {
      width: {
        inner: 1,
        outer: 4,
      },
      color: semantic.color.state.focusRing,
    },
    surface: {
      hover: semantic.color.bg.surfaceHover,
      pressed: semantic.color.bg.surfacePressed,
      selected: semantic.color.bg.selected,
    },
    border: {
      focus: semantic.color.border.focus,
      error: semantic.color.border.danger,
      success: semantic.color.border.success,
    },
    text: {
      disabled: semantic.color.text.disabled,
    },
    icon: {
      disabled: semantic.color.icon.disabled,
    },
    statePrecedence: [
      "disabled",
      "loading",
      "error",
      "focus",
      "pressed",
      "hover",
      "default",
    ],
  },
  layout: {
    pagePadding: foundation.grid.pagePadding,
    gridColumns: foundation.grid.columns,
    gutter: foundation.grid.gutter,
    container: foundation.container,
    pageHeaderGap: foundation.spacing["6"],
    sectionGap: foundation.spacing["8"],
    panelGap: foundation.spacing["5"],
    formMaxWidth: foundation.container.sm,
    drawerWidth: 480,
    drawerWidthWide: 560,
    detailRailWidth: 320,
  },
  component: {
    controlHeight: {
      sm: 32,
      md: 40,
      lg: 48,
    },
    buttonPaddingX: {
      sm: 14,
      md: 18,
      lg: 22,
    },
    badgeHeight: {
      sm: 20,
      md: 24,
    },
    tableRowHeight: {
      compact: 40,
      comfortable: 48,
    },
    modalWidth: {
      sm: 480,
      md: 640,
      lg: 800,
    },
    navItemHeight: {
      sidebar: 40,
      topbar: 40,
      subnav: 32,
    },
    iconSizeByContext: {
      table: foundation.icon.size.xs,
      button: foundation.icon.size.xs,
      nav: foundation.icon.size.sm,
      card: foundation.icon.size.md,
    },
  },
} as const;

export type AliasTokens = typeof alias;
