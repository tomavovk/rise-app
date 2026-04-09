import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { CheckMarkIcon, IndeterminateIcon } from "./choice-icons";
import { cx, type CssVars } from "./utils";

export type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> & {
  description?: React.ReactNode;
  errorText?: string;
  indeterminate?: boolean;
  label?: React.ReactNode;
};

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { className, description, disabled, errorText, id, indeterminate = false, label, style, ...props },
  ref,
) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const innerRef = React.useRef<HTMLInputElement | null>(null);
    const isInvalid = Boolean(errorText);

    React.useEffect(() => {
      if (!innerRef.current) return;
      innerRef.current.indeterminate = indeterminate;
    }, [indeterminate]);

    const setRefs = (node: HTMLInputElement | null) => {
      innerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    const cssVars: CssVars = {
      "--rssc-motion-duration": foundation.motion.duration.fast,
      "--rssc-motion-easing": foundation.motion.easing.standard,
      "--rssc-focus-shadow": alias.shadow.focus,
      "--rssc-choice-size": "16px",
      "--rssc-choice-bg": semantic.color.bg.surface,
      "--rssc-choice-border": semantic.color.border.default,
      "--rssc-choice-checked-bg": semantic.color.action.primary.bg,
      "--rssc-choice-checked-border": semantic.color.action.primary.bg,
      "--rssc-choice-checked-icon": semantic.color.action.primary.text,
      "--rssc-choice-disabled-bg": semantic.color.state.disabledFill,
      "--rssc-choice-disabled-border": semantic.color.border.disabled,
      "--rssc-choice-error-border": semantic.color.border.danger,
      "--rssc-choice-label-color": semantic.color.text.primary,
      "--rssc-choice-description-color": semantic.color.text.secondary,
      ...style,
    };

    return (
      <div
        className={cx("rssc-choice", "rssc-choice--checkbox", className)}
        data-disabled={disabled || undefined}
        data-indeterminate={indeterminate || undefined}
        data-invalid={isInvalid || undefined}
        style={cssVars}
      >
        <label className="rssc-choice__label-row" htmlFor={inputId}>
          <input {...props} ref={setRefs} className="rssc-choice__input" disabled={disabled} id={inputId} type="checkbox" />
          <span className="rssc-choice__control">
            <span className="rssc-choice__indicator">
              {indeterminate ? (
                <IndeterminateIcon size={12} strokeWidth={2} />
              ) : (
                <CheckMarkIcon size={12} strokeWidth={2} />
              )}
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
