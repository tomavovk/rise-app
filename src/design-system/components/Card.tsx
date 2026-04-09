import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { cx, type CssVars } from "./utils";

export type CardVariant = "base" | "interactive" | "stat" | "list";

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  description?: React.ReactNode;
  footer?: React.ReactNode;
  headerAction?: React.ReactNode;
  title?: React.ReactNode;
  value?: React.ReactNode;
  variant?: CardVariant;
};

const variantPadding = {
  base: foundation.spacing["5"],
  interactive: foundation.spacing["5"],
  stat: foundation.spacing["5"],
  list: foundation.spacing["4"],
} as const;

export const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card(
  { children, className, description, footer, headerAction, style, title, value, variant = "base", ...props },
  ref,
) {
  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-focus-shadow": alias.shadow.focus,
    "--rssc-card-bg": semantic.color.bg.surface,
    "--rssc-card-border": semantic.color.border.subtle,
    "--rssc-card-border-hover": semantic.color.border.default,
    "--rssc-card-radius": `${foundation.radius.lg}px`,
    "--rssc-card-shadow": alias.shadow.card,
    "--rssc-card-shadow-hover": alias.shadow.dropdown,
    "--rssc-card-padding": `${variantPadding[variant]}px`,
    "--rssc-card-gap": `${foundation.spacing["4"]}px`,
    "--rssc-card-title-color": semantic.color.text.primary,
    "--rssc-card-meta-color": semantic.color.text.secondary,
    "--rssc-card-value-color": semantic.color.text.primary,
    ...style,
  };

  return (
    <div
      {...props}
      ref={ref}
      className={cx("rssc-card", variant === "interactive" && "rssc-card--interactive", className)}
      style={cssVars}
      tabIndex={variant === "interactive" ? 0 : props.tabIndex}
    >
      {(title || headerAction) && (
        <div className="rssc-card__header">
          <div>
            {title ? <div className="rssc-card__title">{title}</div> : null}
            {description && variant !== "stat" ? <div className="rssc-card__description">{description}</div> : null}
          </div>
          {headerAction}
        </div>
      )}
      {variant === "stat" && value ? <div className="rssc-card__stat-value">{value}</div> : null}
      {variant === "stat" && description ? <div className="rssc-card__meta">{description}</div> : null}
      {children}
      {footer ? <div className="rssc-card__footer">{footer}</div> : null}
    </div>
  );
});
