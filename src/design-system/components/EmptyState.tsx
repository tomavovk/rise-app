import * as React from "react";

import "./styles.css";
import { foundation, semantic } from "../tokens";
import { cx, type CssVars } from "./utils";

export type EmptyStateVariant = "page-empty" | "section-empty" | "table-empty" | "filtered-empty";

export type EmptyStateProps = Omit<React.HTMLAttributes<HTMLDivElement>, "title"> & {
  action?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  title: React.ReactNode;
  variant?: EmptyStateVariant;
};

const variantPadding = {
  "page-empty": 48,
  "section-empty": 32,
  "table-empty": 32,
  "filtered-empty": 32,
} as const;

export function EmptyState({
  action,
  className,
  description,
  icon,
  style,
  title,
  variant = "section-empty",
  ...props
}: EmptyStateProps) {
  const cssVars: CssVars = {
    "--rssc-empty-padding": `${variantPadding[variant]}px`,
    "--rssc-empty-icon-color": semantic.color.text.tertiary,
    "--rssc-empty-title-color": semantic.color.text.primary,
    "--rssc-empty-description-color": semantic.color.text.secondary,
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    ...style,
  };

  return (
    <div {...props} className={cx("rssc-empty-state", className)} style={cssVars}>
      {icon ? <div className="rssc-empty-state__icon">{icon}</div> : null}
      <div className="rssc-empty-state__title">{title}</div>
      {description ? <div className="rssc-empty-state__description">{description}</div> : null}
      {action}
    </div>
  );
}
