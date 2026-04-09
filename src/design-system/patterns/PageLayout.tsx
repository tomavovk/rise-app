import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { cx, type CssVars } from "../components/utils";

export type PageLayoutVariant = "full-width" | "main-plus-rail" | "centered-form";

export type PageLayoutProps = {
  children: React.ReactNode;
  className?: string;
  header?: React.ReactNode;
  rail?: React.ReactNode;
  variant?: PageLayoutVariant;
};

export function PageLayout({ children, className, header, rail, variant = "full-width" }: PageLayoutProps) {
  const cssVars: CssVars = {
    "--rssc-page-padding-y": `${foundation.spacing["6"]}px`,
    "--rssc-page-padding-x": `${alias.layout.pagePadding.desktop}px`,
    "--rssc-page-max-width":
      variant === "centered-form" ? `${alias.layout.formMaxWidth}px` : `${alias.layout.container.xl}px`,
    "--rssc-page-gap": `${alias.layout.pageHeaderGap}px`,
    "--rssc-page-panel-gap": `${alias.layout.panelGap}px`,
    "--rssc-page-rail-width": `${alias.layout.detailRailWidth}px`,
    "--rssc-page-title-color": semantic.color.text.primary,
    "--rssc-page-description-color": semantic.color.text.secondary,
  };

  return (
    <main className={cx("rssc-page-layout", className)} style={cssVars}>
      <div className="rssc-page-layout__inner">
        {header}
        {variant === "main-plus-rail" && rail ? (
          <div className="rssc-page-layout__split">
            <div className="rssc-page-layout__content">{children}</div>
            <aside className="rssc-page-layout__rail">{rail}</aside>
          </div>
        ) : (
          <div className="rssc-page-layout__content">{children}</div>
        )}
      </div>
    </main>
  );
}

export type PageHeaderProps = {
  actions?: React.ReactNode;
  description?: React.ReactNode;
  title: React.ReactNode;
};

export function PageHeader({ actions, description, title }: PageHeaderProps) {
  return (
    <div className="rssc-page-header">
      <div className="rssc-page-header__main">
        <div className="rssc-page-header__title">{title}</div>
        {description ? <div className="rssc-page-header__description">{description}</div> : null}
      </div>
      {actions}
    </div>
  );
}
