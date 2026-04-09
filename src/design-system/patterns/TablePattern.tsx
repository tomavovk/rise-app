import * as React from "react";

import "./styles.css";
import { foundation } from "../tokens";
import { cx, type CssVars } from "../components/utils";

export type TablePatternProps = {
  actions?: React.ReactNode;
  className?: string;
  filters?: React.ReactNode;
  footer?: React.ReactNode;
  search?: React.ReactNode;
  table: React.ReactNode;
  title?: React.ReactNode;
};

export function TablePattern({ actions, className, filters, footer, search, table, title }: TablePatternProps) {
  const cssVars: CssVars = {
    gap: `${foundation.spacing["4"]}px`,
  };

  return (
    <section className={cx("rssc-table-pattern", className)} style={cssVars}>
      {(title || search || filters || actions) && (
        <div className="rssc-table-pattern__header">
          <div className="rssc-table-pattern__main">
            {title ? <div className="rssc-card__title">{title}</div> : null}
            {search}
            {filters ? <div className="rssc-table-pattern__filters">{filters}</div> : null}
          </div>
          {actions ? <div className="rssc-table-pattern__actions">{actions}</div> : null}
        </div>
      )}
      {table}
      {footer}
    </section>
  );
}
