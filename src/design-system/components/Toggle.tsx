import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { cx, type CssVars } from "./utils";

export type ToggleProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> & {
  description?: React.ReactNode;
  label?: React.ReactNode;
};

export const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(function Toggle(
  { className, description, disabled, id, label, style, ...props },
  ref,
) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-focus-shadow": alias.shadow.focus,
    "--rssc-toggle-track-width": "36px",
    "--rssc-toggle-track-height": "20px",
    "--rssc-toggle-thumb-size": "16px",
    "--rssc-toggle-bg": semantic.color.bg.surfaceHover,
    "--rssc-toggle-border": semantic.color.border.default,
    "--rssc-toggle-checked-bg": semantic.color.action.primary.bg,
    "--rssc-toggle-checked-border": semantic.color.action.primary.bg,
    "--rssc-toggle-thumb-bg": semantic.color.bg.surface,
    "--rssc-toggle-disabled-bg": semantic.color.state.disabledFill,
    "--rssc-toggle-disabled-border": semantic.color.border.disabled,
    "--rssc-choice-label-color": semantic.color.text.primary,
    "--rssc-choice-description-color": semantic.color.text.secondary,
    ...style,
  };

  return (
    <div className={cx("rssc-toggle", className)} data-disabled={disabled || undefined} style={cssVars}>
      <label className="rssc-toggle__label-row" htmlFor={inputId}>
        <input {...props} ref={ref} className="rssc-toggle__input" disabled={disabled} id={inputId} type="checkbox" />
        <span className="rssc-toggle__track">
          <span className="rssc-toggle__thumb" />
        </span>
        {(label || description) && (
          <span className="rssc-toggle__label-group">
            {label ? <span className="rssc-toggle__label">{label}</span> : null}
            {description ? <span className="rssc-toggle__description">{description}</span> : null}
          </span>
        )}
      </label>
    </div>
  );
});
