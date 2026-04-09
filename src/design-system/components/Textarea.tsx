import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { cx, type CssVars } from "./utils";

export type TextareaSize = "md" | "lg";
export type TextareaVariant = "default" | "resizable";

export type TextareaProps = Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> & {
  errorText?: string;
  fullWidth?: boolean;
  helperText?: string;
  label?: React.ReactNode;
  textareaSize?: TextareaSize;
  variant?: TextareaVariant;
};

const textareaSizeStyles = {
  md: {
    minHeight: 88,
    paddingX: foundation.spacing["3"],
    fontSize: semantic.text.body.md.size,
    lineHeight: semantic.text.body.md.lineHeight,
  },
  lg: {
    minHeight: 128,
    paddingX: foundation.spacing["3"],
    fontSize: semantic.text.body.md.size,
    lineHeight: semantic.text.body.md.lineHeight,
  },
} as const;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    className,
    disabled,
    errorText,
    fullWidth = false,
    helperText,
    id,
    label,
    style,
    textareaSize = "md",
    variant = "default",
    ...props
  },
  ref,
) {
  const generatedId = React.useId();
  const textareaId = id ?? generatedId;
  const sizeStyle = textareaSizeStyles[textareaSize];
  const isInvalid = Boolean(errorText);

  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-focus-shadow": alias.shadow.focus,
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
    "--rssc-textarea-min-height": `${sizeStyle.minHeight}px`,
    ...style,
  };

  return (
    <div
      className={cx("rssc-field-root", "rssc-textarea-root", fullWidth && "rssc-textarea-root--full-width", className)}
      data-disabled={disabled || undefined}
      data-invalid={isInvalid || undefined}
      style={cssVars}
    >
      {label ? (
        <label className="rssc-field-label" htmlFor={textareaId}>
          {label}
        </label>
      ) : null}
      <div className="rssc-textarea-shell">
        <textarea
          {...props}
          ref={ref}
          className={cx("rssc-textarea-element", variant === "resizable" && "rssc-textarea-element--resizable")}
          disabled={disabled}
          id={textareaId}
        />
      </div>
      {errorText || helperText ? <div className="rssc-field-message">{errorText ?? helperText}</div> : null}
    </div>
  );
});
