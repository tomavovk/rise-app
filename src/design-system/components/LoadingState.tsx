import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { SpinnerIcon } from "./internal-icons";
import { cx, type CssVars } from "./utils";

export type LoadingStateVariant = "button-loading" | "inline-spinner" | "table-skeleton" | "card-skeleton";

export type LoadingStateProps = React.HTMLAttributes<HTMLDivElement> & {
  label?: React.ReactNode;
  rows?: number;
  variant?: LoadingStateVariant;
};

export function LoadingState({
  className,
  label = "Loading",
  rows = 4,
  style,
  variant = "inline-spinner",
  ...props
}: LoadingStateProps) {
  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-loading-color": semantic.color.text.secondary,
    "--rssc-skeleton-bg": semantic.color.bg.surfaceHover,
    "--rssc-table-row-height": `${alias.component.tableRowHeight.compact}px`,
    ...style,
  };

  if (variant === "inline-spinner" || variant === "button-loading") {
    return (
      <div {...props} className={cx("rssc-loading-state", "rssc-loading-state--inline", className)} style={cssVars}>
        <SpinnerIcon size={foundation.icon.size.xs} strokeWidth={foundation.icon.strokeWidth.default} />
        <span>{label}</span>
      </div>
    );
  }

  if (variant === "card-skeleton") {
    return (
      <div {...props} className={cx("rssc-loading-state", className)} style={cssVars}>
        <div className="rssc-loading-state__card">
          <div className="rssc-skeleton rssc-loading-state__line--sm" />
          <div className="rssc-skeleton rssc-loading-state__line--lg" />
          <div className="rssc-skeleton rssc-loading-state__line--md" />
        </div>
      </div>
    );
  }

  return (
    <div {...props} className={cx("rssc-loading-state", className)} style={cssVars}>
      <div className="rssc-loading-state__table">
        {Array.from({ length: rows }).map((_, index) => (
          <div className="rssc-loading-state__table-row" key={index}>
            <div className="rssc-skeleton rssc-loading-state__line--lg" />
          </div>
        ))}
      </div>
    </div>
  );
}
