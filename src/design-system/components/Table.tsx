import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { EmptyState } from "./EmptyState";
import { LoadingState } from "./LoadingState";
import { StatusMessage } from "./StatusMessage";
import { cx, type CssVars } from "./utils";

export type TableVariant = "compact" | "comfortable";

export type TableColumn<Row> = {
  align?: "left" | "center" | "right";
  cell?: (row: Row) => React.ReactNode;
  header: React.ReactNode;
  id: string;
  secondaryCell?: (row: Row) => React.ReactNode;
  width?: string | number;
};

export type TableProps<Row> = {
  actions?: React.ReactNode;
  columns: TableColumn<Row>[];
  emptyDescription?: React.ReactNode;
  emptyTitle?: React.ReactNode;
  error?: React.ReactNode;
  filters?: React.ReactNode;
  footer?: React.ReactNode;
  getRowId: (row: Row) => string;
  loading?: boolean;
  onRowClick?: (row: Row) => void;
  rows: Row[];
  search?: React.ReactNode;
  selectedRowIds?: string[];
  title?: React.ReactNode;
  variant?: TableVariant;
};

export function Table<Row>({
  actions,
  columns,
  emptyDescription,
  emptyTitle = "No records found",
  error,
  filters,
  footer,
  getRowId,
  loading = false,
  onRowClick,
  rows,
  search,
  selectedRowIds = [],
  title,
  variant = "compact",
}: TableProps<Row>) {
  const cssVars: CssVars = {
    "--rssc-motion-duration": foundation.motion.duration.fast,
    "--rssc-motion-easing": foundation.motion.easing.standard,
    "--rssc-table-border": semantic.color.border.subtle,
    "--rssc-table-radius": `${foundation.radius.lg}px`,
    "--rssc-table-bg": semantic.color.bg.surface,
    "--rssc-table-row-border": semantic.color.border.subtle,
    "--rssc-table-head-color": semantic.color.text.secondary,
    "--rssc-table-head-bg": semantic.color.bg.surfaceSoft,
    "--rssc-table-row-hover": semantic.color.bg.surfaceHover,
    "--rssc-table-row-selected": semantic.color.bg.selected,
    "--rssc-table-cell-primary": semantic.color.text.primary,
    "--rssc-table-cell-secondary": semantic.color.text.tertiary,
    "--rssc-table-row-height": `${variant === "compact" ? alias.component.tableRowHeight.compact : alias.component.tableRowHeight.comfortable}px`,
  };

  return (
    <div className="rssc-table" style={cssVars}>
      {(title || search || filters || actions) && (
        <div className="rssc-table__toolbar">
          <div className="rssc-table__toolbar-main">
            {title ? <div className="rssc-card__title">{title}</div> : null}
            {search}
            {filters ? <div className="rssc-table__toolbar-filters">{filters}</div> : null}
          </div>
          {actions ? <div className="rssc-table__toolbar-actions">{actions}</div> : null}
        </div>
      )}
      <div className="rssc-table__surface">
        {error ? (
          <StatusMessage description={error} title="Unable to load records" tone="danger" />
        ) : loading ? (
          <LoadingState rows={5} variant="table-skeleton" />
        ) : rows.length === 0 ? (
          <EmptyState description={emptyDescription} title={emptyTitle} variant="table-empty" />
        ) : (
          <div className="rssc-table__scroll">
            <table className="rssc-table__element">
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th
                      key={column.id}
                      style={{
                        textAlign: column.align ?? "left",
                        width: column.width,
                      }}
                    >
                      {column.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const rowId = getRowId(row);
                  const selected = selectedRowIds.includes(rowId);

                  return (
                    <tr
                      className="rssc-table__row"
                      data-selected={selected || undefined}
                      key={rowId}
                      onClick={onRowClick ? () => onRowClick(row) : undefined}
                      style={onRowClick ? { cursor: "pointer" } : undefined}
                    >
                      {columns.map((column) => (
                        <td key={column.id} style={{ textAlign: column.align ?? "left" }}>
                          <div className="rssc-table__cell-primary">
                            {column.cell ? column.cell(row) : (row as Record<string, React.ReactNode>)[column.id]}
                          </div>
                          {column.secondaryCell ? (
                            <div className="rssc-table__cell-secondary">{column.secondaryCell(row)}</div>
                          ) : null}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {footer ? <div className="rssc-table__footer">{footer}</div> : null}
      </div>
    </div>
  );
}
