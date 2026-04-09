import * as React from "react";

import "./styles.css";
import { foundation } from "../tokens";
import { cx, type CssVars } from "../components/utils";

export type DetailViewVariant = "stacked" | "tabbed" | "main-plus-rail";

export type DetailViewProps = {
  activity?: React.ReactNode;
  className?: string;
  rail?: React.ReactNode;
  sections: React.ReactNode;
  summary: React.ReactNode;
  variant?: DetailViewVariant;
};

export function DetailView({ activity, className, rail, sections, summary, variant = "stacked" }: DetailViewProps) {
  const cssVars: CssVars = {
    gap: `${foundation.spacing["6"]}px`,
  };

  if (variant === "main-plus-rail" && rail) {
    return (
      <div className={cx("rssc-detail-view", className)} style={cssVars}>
        <div className="rssc-detail-view__summary">{summary}</div>
        <div className="rssc-page-layout__split">
          <div className="rssc-detail-view__sections">{sections}</div>
          <aside className="rssc-page-layout__rail">{rail}</aside>
        </div>
        {activity ? <div className="rssc-detail-view__activity">{activity}</div> : null}
      </div>
    );
  }

  return (
    <div className={cx("rssc-detail-view", className)} style={cssVars}>
      <div className="rssc-detail-view__summary">{summary}</div>
      <div className="rssc-detail-view__sections">{sections}</div>
      {activity ? <div className="rssc-detail-view__activity">{activity}</div> : null}
    </div>
  );
}
