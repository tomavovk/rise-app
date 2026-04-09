import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { CloseIcon, SearchIcon } from "./internal-icons";
import { cx, type CssVars } from "./utils";

export type InputVariant = "text" | "number" | "search";
export type InputSize = "sm" | "md" | "lg";

export type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> & {
  clearLabel?: string;
  errorText?: string;
  fullWidth?: boolean;
  helperText?: string;
  inputSize?: InputSize;
  label?: React.ReactNode;
  onClear?: () => void;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  variant?: InputVariant;
};

const inputSizeStyles = {
  sm: {
    height: alias.component.controlHeight.sm,
    paddingX: foundation.spacing["3"],
    fontSize: semantic.text.body.sm.size,
    lineHeight: semantic.text.body.sm.lineHeight,
  },
  md: {
    height: alias.component.controlHeight.md,
    paddingX: foundation.spacing["3"],
    fontSize: semantic.text.body.md.size,
    lineHeight: semantic.text.body.md.lineHeight,
  },
  lg: {
    height: alias.component.controlHeight.lg,
    paddingX: 14,
    fontSize: semantic.text.body.md.size,
    lineHeight: semantic.text.body.md.lineHeight,
  },
} as const;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    className,
    clearLabel = "Clear input",
    disabled,
    errorText,
    fullWidth = false,
    helperText,
    id,
    inputSize = "md",
    label,
    onClear,
    prefix,
    style,
    suffix,
    type,
    value,
    variant = "text",
    ...props
  },
  ref,
) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const sizeStyle = inputSizeStyles[inputSize];
  const isInvalid = Boolean(errorText);
  const hasValue = typeof value === "string" ? value.length > 0 : typeof value === "number";
  const resolvedType = variant === "number" ? "number" : type ?? "text";

  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-focus-shadow": alias.shadow.focus,
    "--rssc-field-height": `${sizeStyle.height}px`,
    "--rssc-field-padding-x": `${sizeStyle.paddingX}px`,
    "--rssc-field-radius": `${foundation.radius.md}px`,
    "--rssc-field-bg": semantic.color.bg.surface,
    "--rssc-field-bg-disabled": semantic.color.state.disabledFill,
    "--rssc-field-border": semantic.color.border.subtle,
    "--rssc-field-border-hover": semantic.color.border.default,
    "--rssc-field-border-focus": semantic.color.border.focus,
    "--rssc-field-border-error": semantic.color.border.danger,
    "--rssc-field-border-disabled": semantic.color.border.disabled,
    "--rssc-field-text-color": semantic.color.text.primary,
    "--rssc-field-text-disabled": semantic.color.text.disabled,
    "--rssc-field-placeholder-color": semantic.color.text.tertiary,
    "--rssc-field-label-color": semantic.color.text.secondary,
    "--rssc-field-message-color": semantic.color.text.tertiary,
    "--rssc-field-message-error": semantic.color.text.danger,
    "--rssc-field-font-size": `${sizeStyle.fontSize}px`,
    "--rssc-field-line-height": `${sizeStyle.lineHeight}px`,
    ...style,
  };

  return (
    <div
      className={cx("rssc-field-root", "rssc-input-root", fullWidth && "rssc-input-root--full-width", className)}
      data-disabled={disabled || undefined}
      data-invalid={isInvalid || undefined}
      style={cssVars}
    >
      {label ? (
        <label className="rssc-field-label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <div className="rssc-input-shell">
        {variant === "search" ? (
          <span aria-hidden="true" className="rssc-input-affix">
            <SearchIcon size={foundation.icon.size.xs} strokeWidth={foundation.icon.strokeWidth.default} />
          </span>
        ) : null}
        {prefix ? <span className="rssc-input-affix">{prefix}</span> : null}
        <input
          {...props}
          ref={ref}
          className="rssc-input-element"
          disabled={disabled}
          id={inputId}
          type={resolvedType}
          value={value}
        />
        {suffix ? <span className="rssc-input-affix">{suffix}</span> : null}
        {variant === "search" && onClear && hasValue ? (
          <button
            aria-label={clearLabel}
            className="rssc-input-action"
            onClick={onClear}
            type="button"
          >
            <CloseIcon size={foundation.icon.size.xs} strokeWidth={foundation.icon.strokeWidth.default} />
          </button>
        ) : null}
      </div>
      {errorText || helperText ? <div className="rssc-field-message">{errorText ?? helperText}</div> : null}
    </div>
  );
});
