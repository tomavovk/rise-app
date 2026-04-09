import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { SpinnerIcon } from "./internal-icons";
import { cx, type CssVars } from "./utils";

export type IconButtonVariant = "ghost" | "subtle" | "filled";
export type IconButtonSize = "sm" | "md" | "lg";
export type IconButtonShape = "round" | "square";

export type IconButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  "aria-label": string;
  icon: React.ReactNode;
  loading?: boolean;
  shape?: IconButtonShape;
  size?: IconButtonSize;
  variant?: IconButtonVariant;
};

const sizeStyles = {
  sm: { frame: alias.component.controlHeight.sm, icon: foundation.icon.size.xs },
  md: { frame: alias.component.controlHeight.md, icon: foundation.icon.size.xs },
  lg: { frame: alias.component.controlHeight.lg, icon: foundation.icon.size.sm },
} as const;

const variantStyles = {
  ghost: {
    background: "transparent",
    backgroundHover: semantic.color.bg.surfaceHover,
    backgroundActive: semantic.color.bg.surfacePressed,
    border: "transparent",
    text: semantic.color.icon.secondary,
  },
  subtle: {
    background: semantic.color.bg.surfaceSoft,
    backgroundHover: semantic.color.bg.surfaceHover,
    backgroundActive: semantic.color.bg.surfacePressed,
    border: semantic.color.border.subtle,
    text: semantic.color.icon.primary,
  },
  filled: {
    background: semantic.color.action.primary.bg,
    backgroundHover: semantic.color.action.primary.bgHover,
    backgroundActive: semantic.color.action.primary.bgActive,
    border: "transparent",
    text: semantic.color.action.primary.text,
  },
} as const;

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    className,
    disabled,
    icon,
    loading = false,
    shape = "round",
    size = "md",
    style,
    type = "button",
    variant = "ghost",
    ...props
  },
  ref,
) {
  const sizeStyle = sizeStyles[size];
  const variantStyle = variantStyles[variant];

  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-icon-button-size": `${sizeStyle.frame}px`,
    "--rssc-icon-button-radius": `${shape === "round" ? foundation.radius.full : foundation.radius.sm}px`,
    "--rssc-button-bg": variantStyle.background,
    "--rssc-button-bg-hover": variantStyle.backgroundHover,
    "--rssc-button-bg-active": variantStyle.backgroundActive,
    "--rssc-button-border": variantStyle.border,
    "--rssc-button-border-hover": variantStyle.border,
    "--rssc-button-border-active": variantStyle.border,
    "--rssc-button-text": variantStyle.text,
    "--rssc-focus-shadow": alias.shadow.focus,
    "--rssc-disabled-opacity": alias.interaction.opacity.disabled,
    "--rssc-spinner-size": `${sizeStyle.icon}px`,
    ...style,
  };

  return (
    <button
      {...props}
      ref={ref}
      className={cx("rssc-icon-button", className)}
      data-loading={loading || undefined}
      disabled={disabled || loading}
      style={cssVars}
      type={type}
    >
      {loading ? (
        <span aria-hidden="true" className="rssc-icon-button__icon">
          <SpinnerIcon size={sizeStyle.icon} strokeWidth={foundation.icon.strokeWidth.default} />
        </span>
      ) : (
        <span aria-hidden="true" className="rssc-icon-button__icon">
          {icon}
        </span>
      )}
    </button>
  );
});
