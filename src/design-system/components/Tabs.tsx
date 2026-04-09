import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { cx, type CssVars } from "./utils";

export type TabItem = {
  disabled?: boolean;
  icon?: React.ReactNode;
  id: string;
  label: React.ReactNode;
};

export type TabsProps = React.HTMLAttributes<HTMLDivElement> & {
  items: TabItem[];
  onValueChange?: (value: string) => void;
  value: string;
};

export function Tabs({ className, items, onValueChange, style, value, ...props }: TabsProps) {
  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-focus-shadow": alias.shadow.focus,
    "--rssc-tabs-track-bg": semantic.color.bg.surfaceSoft,
    "--rssc-tabs-height": `${alias.component.controlHeight.sm}px`,
    "--rssc-tabs-padding-x": `${foundation.spacing["3"]}px`,
    "--rssc-tabs-item-color": semantic.color.text.secondary,
    "--rssc-tabs-item-hover": semantic.color.bg.surfaceHover,
    "--rssc-tabs-item-active-bg": semantic.color.bg.selected,
    "--rssc-tabs-item-active-color": semantic.color.text.primary,
    "--rssc-disabled-opacity": alias.interaction.opacity.disabled,
    ...style,
  };

  return (
    <div {...props} className={cx("rssc-tabs", className)} role="tablist" style={cssVars}>
      {items.map((item) => {
        const active = item.id === value;

        return (
          <button
            key={item.id}
            aria-selected={active}
            className="rssc-tabs__item"
            data-active={active || undefined}
            disabled={item.disabled}
            onClick={() => onValueChange?.(item.id)}
            role="tab"
            type="button"
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
