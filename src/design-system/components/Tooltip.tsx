import * as React from "react";

import { semantic } from "../tokens";
import { cx, type CssVars } from "./utils";

export type TooltipProps = React.HTMLAttributes<HTMLSpanElement> & {
  children: React.ReactNode;
  visible?: boolean;
};

export function Tooltip({ children, className, style, visible = true, ...props }: TooltipProps) {
  if (!visible) return null;

  const cssVars: CssVars = {
    background: semantic.color.bg.inverse,
    color: semantic.color.text.inverse,
    borderRadius: "10px",
    padding: "6px 10px",
    fontSize: "12px",
    lineHeight: "16px",
    display: "inline-flex",
    maxWidth: "240px",
    boxShadow: "0 8px 24px rgba(23, 23, 23, 0.18)",
    ...style,
  };

  return (
    <span {...props} className={cx(className)} role="tooltip" style={cssVars}>
      {children}
    </span>
  );
}
