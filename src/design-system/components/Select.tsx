"use client";

import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { CheckIcon, ChevronDownIcon, CloseIcon, SearchIcon } from "./select-icons";
import { cx, type CssVars } from "./utils";

export type SelectVariant = "single" | "searchable" | "multi";
export type SelectSize = "sm" | "md" | "lg";

export type SelectOption = {
  description?: React.ReactNode;
  disabled?: boolean;
  label: React.ReactNode;
  value: string;
};

export type SelectProps = {
  className?: string;
  clearLabel?: string;
  disabled?: boolean;
  errorText?: string;
  fullWidth?: boolean;
  helperText?: string;
  inputSize?: SelectSize;
  label?: React.ReactNode;
  onValueChange?: (value: string | string[]) => void;
  options: SelectOption[];
  placeholder?: string;
  value?: string | string[];
  variant?: SelectVariant;
};

const sizeStyles = {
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

function useOutsideClick<T extends HTMLElement>(ref: React.RefObject<T | null>, handler: () => void) {
  React.useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!ref.current) return;
      if (ref.current.contains(event.target as Node)) return;
      handler();
    }

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [handler, ref]);
}

export function Select({
  className,
  clearLabel = "Clear selection",
  disabled = false,
  errorText,
  fullWidth = false,
  helperText,
  inputSize = "md",
  label,
  onValueChange,
  options,
  placeholder = "Select an option",
  value,
  variant = "single",
}: SelectProps) {
  const generatedId = React.useId();
  const [isOpen, setIsOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [internalValue, setInternalValue] = React.useState<string | string[]>(variant === "multi" ? [] : "");
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const inputId = `${generatedId}-select`;
  const labelId = `${inputId}-label`;
  const sizeStyle = sizeStyles[inputSize];
  const isInvalid = Boolean(errorText);
  const currentValue = value ?? internalValue;

  useOutsideClick(rootRef, () => setIsOpen(false));

  const filteredOptions =
    variant === "searchable" && query
      ? options.filter((option) => `${option.label}`.toLowerCase().includes(query.toLowerCase()))
      : options;

  const selectedOptions =
    variant === "multi"
      ? options.filter((option) => Array.isArray(currentValue) && currentValue.includes(option.value))
      : options.filter((option) => !Array.isArray(currentValue) && currentValue === option.value);

  const displayValue =
    variant === "multi"
      ? selectedOptions.length <= 2
        ? selectedOptions.map((option) => option.label).join(", ")
        : `${selectedOptions.length} selected`
      : selectedOptions[0]?.label;

  const updateValue = (nextValue: string | string[]) => {
    if (value === undefined) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  };

  const handleSelect = (optionValue: string) => {
    if (variant === "multi") {
      const current = Array.isArray(currentValue) ? currentValue : [];
      const next = current.includes(optionValue)
        ? current.filter((item) => item !== optionValue)
        : [...current, optionValue];
      updateValue(next);
      return;
    }

    updateValue(optionValue);
    setIsOpen(false);
  };

  const canClear =
    variant === "multi"
      ? Array.isArray(currentValue) && currentValue.length > 0
      : typeof currentValue === "string" && currentValue.length > 0;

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
    "--rssc-disabled-opacity": alias.interaction.opacity.disabled,
    "--rssc-select-panel-bg": semantic.color.bg.surface,
    "--rssc-select-panel-border": semantic.color.border.subtle,
    "--rssc-select-panel-radius": `${foundation.radius.lg}px`,
    "--rssc-select-panel-shadow": alias.shadow.dropdown,
    "--rssc-select-option-hover": semantic.color.bg.surfaceHover,
    "--rssc-select-option-selected": semantic.color.bg.selected,
  };

  return (
    <div
      className={cx("rssc-field-root", "rssc-select-root", fullWidth && "rssc-input-root--full-width", className)}
      data-disabled={disabled || undefined}
      data-invalid={isInvalid || undefined}
      ref={rootRef}
      style={cssVars}
    >
      {label ? (
        <div className="rssc-field-label" id={labelId}>
          {label}
        </div>
      ) : null}
      <div
        aria-controls={`${inputId}-panel`}
        aria-expanded={isOpen}
        aria-labelledby={label ? labelId : undefined}
        className="rssc-select-trigger"
        data-disabled={disabled || undefined}
        id={inputId}
        onClick={() => {
          if (!disabled) setIsOpen((current) => !current);
        }}
        onKeyDown={(event) => {
          if (disabled) return;
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsOpen((current) => !current);
          }
          if (event.key === "Escape") {
            setIsOpen(false);
          }
        }}
        role="button"
        tabIndex={disabled ? -1 : 0}
      >
        <span className="rssc-select-trigger-value">
          {variant === "searchable" ? (
            <span aria-hidden="true" className="rssc-select-affix">
              <SearchIcon size={foundation.icon.size.xs} strokeWidth={foundation.icon.strokeWidth.default} />
            </span>
          ) : null}
          {displayValue ? (
            <span>{displayValue}</span>
          ) : (
            <span className="rssc-select-trigger-placeholder">{placeholder}</span>
          )}
        </span>
        <span className="rssc-select-affix">
          {canClear ? (
            <button
              aria-label={clearLabel}
              className="rssc-input-action"
              onClick={(event) => {
                event.stopPropagation();
                updateValue(variant === "multi" ? [] : "");
              }}
              type="button"
            >
              <CloseIcon size={foundation.icon.size.xs} strokeWidth={foundation.icon.strokeWidth.default} />
            </button>
          ) : null}
          <ChevronDownIcon size={foundation.icon.size.xs} strokeWidth={foundation.icon.strokeWidth.default} />
        </span>
      </div>
      {isOpen ? (
        <div className="rssc-select-panel" id={`${inputId}-panel`} role="listbox">
          {variant === "searchable" ? (
            <div className="rssc-select-search">
              <input
                className="rssc-input-element"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search options"
                type="text"
                value={query}
              />
            </div>
          ) : null}
          {filteredOptions.map((option) => {
            const selected =
              variant === "multi"
                ? Array.isArray(currentValue) && currentValue.includes(option.value)
                : currentValue === option.value;

            return (
              <button
                className="rssc-select-option"
                data-selected={selected || undefined}
                disabled={option.disabled}
                key={option.value}
                onClick={() => handleSelect(option.value)}
                type="button"
              >
                <span className="rssc-select-option-label">
                  <span>{option.label}</span>
                  {option.description ? (
                    <span className="rssc-select-option-description">{option.description}</span>
                  ) : null}
                </span>
                {selected ? (
                  <span aria-hidden="true">
                    <CheckIcon size={foundation.icon.size.xs} strokeWidth={foundation.icon.strokeWidth.default} />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
      {errorText || helperText ? <div className="rssc-field-message">{errorText ?? helperText}</div> : null}
    </div>
  );
}
