import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { SpinnerIcon } from "./internal-icons";
import { cx, type CssVars } from "./utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  fullWidth?: boolean;
  leadingIcon?: React.ReactNode;
  loading?: boolean;
  size?: ButtonSize;
  trailingIcon?: React.ReactNode;
  variant?: ButtonVariant;
};

const buttonSizeStyles = {
  sm: {
    height: alias.component.controlHeight.sm,
    paddingX: alias.component.buttonPaddingX.sm,
    fontSize: `${semantic.text.button.md.size}px`,
    fontWeight: semantic.text.button.md.weight,
    iconSize: foundation.icon.size.xs,
  },
  md: {
    height: alias.component.controlHeight.md,
    paddingX: alias.component.buttonPaddingX.md,
    fontSize: `${semantic.text.button.md.size}px`,
    fontWeight: semantic.text.button.md.weight,
    iconSize: foundation.icon.size.xs,
  },
  lg: {
    height: alias.component.controlHeight.lg,
    paddingX: alias.component.buttonPaddingX.lg,
    fontSize: `${semantic.text.button.md.size}px`,
    fontWeight: semantic.text.button.md.weight,
    iconSize: foundation.icon.size.sm,
  },
} as const;

const buttonVariantStyles = {
  primary: {
    background: semantic.color.action.primary.bg,
    backgroundHover: semantic.color.action.primary.bgHover,
    backgroundActive: semantic.color.action.primary.bgActive,
    border: "transparent",
    text: semantic.color.action.primary.text,
  },
  secondary: {
    background: semantic.color.action.secondary.bg,
    backgroundHover: semantic.color.action.secondary.bgHover,
    backgroundActive: semantic.color.bg.surfaceHover,
    border: semantic.color.border.subtle,
    text: semantic.color.action.secondary.text,
  },
  ghost: {
    background: "transparent",
    backgroundHover: semantic.color.action.ghost.bgHover,
    backgroundActive: semantic.color.bg.surfacePressed,
    border: "transparent",
    text: semantic.color.action.ghost.text,
  },
} as const;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    className,
    disabled,
    fullWidth = false,
    leadingIcon,
    loading = false,
    size = "md",
    style,
    trailingIcon,
    type = "button",
    variant = "primary",
    ...props
  },
  ref,
) {
  const sizeStyle = buttonSizeStyles[size];
  const variantStyle = buttonVariantStyles[variant];

  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-button-height": `${sizeStyle.height}px`,
    "--rssc-button-padding-x": `${sizeStyle.paddingX}px`,
    "--rssc-button-radius": `${foundation.radius.full}px`,
    "--rssc-button-gap": `${foundation.spacing["2"]}px`,
    "--rssc-button-bg": variantStyle.background,
    "--rssc-button-bg-hover": variantStyle.backgroundHover,
    "--rssc-button-bg-active": variantStyle.backgroundActive,
    "--rssc-button-border": variantStyle.border,
    "--rssc-button-border-hover": variantStyle.border,
    "--rssc-button-border-active": variantStyle.border,
    "--rssc-button-text": variantStyle.text,
    "--rssc-button-font-size": sizeStyle.fontSize,
    "--rssc-button-font-weight": sizeStyle.fontWeight,
    "--rssc-focus-shadow": alias.shadow.focus,
    "--rssc-disabled-opacity": alias.interaction.opacity.disabled,
    "--rssc-spinner-size": `${sizeStyle.iconSize}px`,
    ...style,
  };

  return (
    <button
      {...props}
      ref={ref}
      className={cx("rssc-button", fullWidth && "rssc-button--full-width", className)}
      data-loading={loading || undefined}
      disabled={disabled || loading}
      style={cssVars}
      type={type}
    >
      {loading ? (
        <span aria-hidden="true" className="rssc-button__icon">
          <SpinnerIcon size={sizeStyle.iconSize} strokeWidth={foundation.icon.strokeWidth.default} />
        </span>
      ) : leadingIcon ? (
        <span aria-hidden="true" className="rssc-button__icon">
          {leadingIcon}
        </span>
      ) : null}
      <span className="rssc-button__label">{children}</span>
      {!loading && trailingIcon ? (
        <span aria-hidden="true" className="rssc-button__icon">
          {trailingIcon}
        </span>
      ) : null}
    </button>
  );
});
