import * as React from "react";

import "./styles.css";
import { foundation, semantic } from "../tokens";
import { cx, type CssVars } from "./utils";

export type StatusTone = "neutral" | "info" | "success" | "warning" | "danger";
export type StatusLevel = "inline-error" | "section-notice" | "page-banner" | "toast";

export type StatusMessageProps = Omit<React.HTMLAttributes<HTMLDivElement>, "title"> & {
  actions?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  level?: StatusLevel;
  title: React.ReactNode;
  tone?: StatusTone;
};

const toneStyles = {
  neutral: {
    bg: semantic.color.bg.surfaceSoft,
    border: semantic.color.border.subtle,
    text: semantic.color.text.secondary,
  },
  info: {
    bg: semantic.color.badge.info.bg,
    border: semantic.color.text.info,
    text: semantic.color.text.info,
  },
  success: {
    bg: semantic.color.badge.success.bg,
    border: semantic.color.text.success,
    text: semantic.color.text.success,
  },
  warning: {
    bg: semantic.color.badge.warning.bg,
    border: semantic.color.text.warning,
    text: semantic.color.text.warning,
  },
  danger: {
    bg: semantic.color.badge.danger.bg,
    border: semantic.color.text.danger,
    text: semantic.color.text.danger,
  },
} as const;

const levelPadding = {
  "inline-error": "10px 12px",
  "section-notice": "12px 14px",
  "page-banner": "14px 16px",
  toast: "12px 14px",
} as const;

export function StatusMessage({
  actions,
  className,
  description,
  icon,
  level = "section-notice",
  style,
  title,
  tone = "neutral",
  ...props
}: StatusMessageProps) {
  const toneStyle = toneStyles[tone];

  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-status-bg": toneStyle.bg,
    "--rssc-status-border": toneStyle.border,
    "--rssc-status-color": toneStyle.text,
    padding: levelPadding[level],
    ...style,
  };

  return (
    <div {...props} className={cx("rssc-status-message", className)} style={cssVars}>
      {icon ? <div aria-hidden="true">{icon}</div> : null}
      <div className="rssc-status-message__body">
        <div className="rssc-status-message__title">{title}</div>
        {description ? <div className="rssc-status-message__description">{description}</div> : null}
      </div>
      {actions ? <div className="rssc-status-message__actions">{actions}</div> : null}
    </div>
  );
}
