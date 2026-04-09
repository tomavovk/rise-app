import * as React from "react";

import "./styles.css";
import { foundation, semantic } from "../tokens";
import type { CssVars } from "../components/utils";

export type AppShellProps = {
  children: React.ReactNode;
  header?: React.ReactNode;
  mobileNavigation?: React.ReactNode;
  sidebar?: React.ReactNode;
};

export function AppShell({ children, header, mobileNavigation, sidebar }: AppShellProps) {
  const cssVars: CssVars = {
    "--rssc-app-shell-bg": semantic.color.bg.canvas,
    "--rssc-sidebar-width": "220px",
    "--rssc-sidebar-border": semantic.color.border.subtle,
    "--rssc-sidebar-bg": semantic.color.bg.surfaceSoft,
    "--rssc-header-border": semantic.color.border.subtle,
    "--rssc-header-bg": semantic.color.bg.surfaceSoft,
    "--rssc-sidebar-label-color": semantic.color.text.tertiary,
  };

  return (
    <div className="rssc-app-shell" style={cssVars}>
      {sidebar ? <aside className="rssc-app-shell__sidebar">{sidebar}</aside> : null}
      <div className="rssc-app-shell__main">
        {header}
        {mobileNavigation}
        {children}
      </div>
    </div>
  );
}

export type AppHeaderProps = {
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
};

export function AppHeader({ leading, trailing }: AppHeaderProps) {
  return (
    <header className="rssc-app-header">
      <div className="rssc-app-header__leading">{leading}</div>
      <div className="rssc-app-header__trailing">{trailing}</div>
    </header>
  );
}

export type AppSidebarGroup = {
  items: React.ReactNode[];
  label?: React.ReactNode;
};

export type AppSidebarProps = {
  footer?: React.ReactNode;
  groups: AppSidebarGroup[];
  header?: React.ReactNode;
};

export function AppSidebar({ footer, groups, header }: AppSidebarProps) {
  return (
    <nav className="rssc-app-sidebar">
      {header ? <div className="rssc-app-sidebar__section">{header}</div> : null}
      {groups.map((group, index) => (
        <div className="rssc-app-sidebar__group" key={index}>
          {group.label ? <div className="rssc-app-sidebar__label">{group.label}</div> : null}
          {group.items}
        </div>
      ))}
      {footer ? <div className="rssc-app-sidebar__section">{footer}</div> : null}
    </nav>
  );
}

export type MobileNavigationProps = {
  children: React.ReactNode;
  visible?: boolean;
};

export function MobileNavigation({ children, visible = false }: MobileNavigationProps) {
  if (!visible) return null;

  const cssVars: CssVars = {
    background: semantic.color.bg.surface,
    borderBottom: `${foundation.border.width.sm}px ${foundation.border.style.default} ${semantic.color.border.subtle}`,
    padding: `${foundation.spacing["3"]}px ${foundation.grid.pagePadding.mobile}px`,
  };

  return <div style={cssVars}>{children}</div>;
}
