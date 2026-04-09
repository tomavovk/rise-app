import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { cx, type CssVars } from "./utils";

export type RadioProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> & {
  description?: React.ReactNode;
  errorText?: string;
  label?: React.ReactNode;
};

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { className, description, disabled, errorText, id, label, style, ...props },
  ref,
) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const isInvalid = Boolean(errorText);

  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-focus-shadow": alias.shadow.focus,
    "--rssc-choice-size": "16px",
    "--rssc-choice-bg": semantic.color.bg.surface,
    "--rssc-choice-border": semantic.color.border.default,
    "--rssc-choice-checked-bg": semantic.color.bg.surface,
    "--rssc-choice-checked-border": semantic.color.action.primary.bg,
    "--rssc-choice-checked-icon": semantic.color.action.primary.bg,
    "--rssc-choice-disabled-bg": semantic.color.state.disabledFill,
    "--rssc-choice-disabled-border": semantic.color.border.disabled,
    "--rssc-choice-error-border": semantic.color.border.danger,
    "--rssc-choice-label-color": semantic.color.text.primary,
    "--rssc-choice-description-color": semantic.color.text.secondary,
    ...style,
  };

  return (
    <div
      className={cx("rssc-choice", "rssc-choice--radio", className)}
      data-disabled={disabled || undefined}
      data-invalid={isInvalid || undefined}
      style={cssVars}
    >
      <label className="rssc-choice__label-row" htmlFor={inputId}>
        <input {...props} ref={ref} className="rssc-choice__input" disabled={disabled} id={inputId} type="radio" />
        <span className="rssc-choice__control">
          <span className="rssc-choice__indicator">
            <span className="rssc-choice__radio-dot" />
          </span>
        </span>
        {(label || description) && (
          <span className="rssc-choice__label-group">
            {label ? <span className="rssc-choice__label">{label}</span> : null}
            {description ? <span className="rssc-choice__description">{description}</span> : null}
          </span>
        )}
      </label>
      {errorText ? <div className="rssc-field-message">{errorText}</div> : null}
    </div>
  );
});
