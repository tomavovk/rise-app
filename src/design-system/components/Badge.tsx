import * as React from "react";

import "./styles.css";
import { foundation, semantic } from "../tokens";
import { cx, type CssVars } from "./utils";

export type BadgeVariant = "neutral" | "info" | "success" | "warning" | "danger";
export type BadgeSize = "sm" | "md";

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  dot?: boolean;
  size?: BadgeSize;
  variant?: BadgeVariant;
};

const sizeStyles = {
  sm: {
    height: 20,
    paddingX: 8,
  },
  md: {
    height: 24,
    paddingX: 10,
  },
} as const;

const variantStyles = {
  neutral: semantic.color.badge.neutral,
  info: semantic.color.badge.info,
  success: semantic.color.badge.success,
  warning: semantic.color.badge.warning,
  danger: semantic.color.badge.danger,
} as const;

export function Badge({ children, className, dot = false, size = "sm", style, variant = "neutral", ...props }: BadgeProps) {
  const sizeStyle = sizeStyles[size];
  const variantStyle = variantStyles[variant];

  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-badge-height": `${sizeStyle.height}px`,
    "--rssc-badge-padding-x": `${sizeStyle.paddingX}px`,
    "--rssc-badge-radius": `${foundation.radius.full}px`,
    "--rssc-badge-bg": variantStyle.bg,
    "--rssc-badge-text": variantStyle.text,
    ...style,
  };

  return (
    <span {...props} className={cx("rssc-badge", className)} style={cssVars}>
      {dot ? <span aria-hidden="true" className="rssc-badge__dot" /> : null}
      <span>{children}</span>
    </span>
  );
}
