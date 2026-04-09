import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { cx, type CssVars } from "./utils";

export type NavItemVariant = "sidebar-item" | "topbar-action" | "subnav-item";

export type NavItemProps = {
  active?: boolean;
  badge?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  href?: string;
  icon?: React.ReactNode;
  label: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  style?: React.CSSProperties;
};

const variantHeight = {
  "sidebar-item": alias.component.navItemHeight.sidebar,
  "topbar-action": alias.component.navItemHeight.topbar,
  "subnav-item": alias.component.navItemHeight.subnav,
} as const;

export function NavItem({
  active = false,
  badge,
  className,
  disabled = false,
  href,
  icon,
  label,
  onClick,
  style,
  variant = "sidebar-item",
}: NavItemProps & { variant?: NavItemVariant }) {
  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-focus-shadow": alias.shadow.focus,
    "--rssc-nav-height": `${variantHeight[variant]}px`,
    "--rssc-nav-radius": `${variant === "subnav-item" ? foundation.radius.full : foundation.radius.sm}px`,
    "--rssc-nav-padding-x": `${foundation.spacing["3"]}px`,
    "--rssc-nav-color": semantic.color.text.secondary,
    "--rssc-nav-hover-bg": semantic.color.bg.surfaceHover,
    "--rssc-nav-active-bg": semantic.color.bg.selected,
    "--rssc-nav-active-color": semantic.color.text.primary,
    ...style,
  };

  const content = (
    <>
      <span className="rssc-nav-item__leading">
        {icon}
        <span className="rssc-nav-item__label">{label}</span>
      </span>
      {badge ? <span className="rssc-nav-item__trailing">{badge}</span> : null}
    </>
  );

  if (href) {
    return (
      <a
        aria-current={active ? "page" : undefined}
        className={cx("rssc-nav-item", className)}
        data-active={active || undefined}
        href={href}
        onClick={onClick}
        style={cssVars}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={cx("rssc-nav-item", className)}
      data-active={active || undefined}
      disabled={disabled}
      onClick={onClick}
      style={cssVars}
      type="button"
    >
      {content}
    </button>
  );
}
