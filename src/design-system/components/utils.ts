import type * as React from "react";

export type CssVars = React.CSSProperties & Record<`--${string}`, string | number | undefined>;

export function cx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}
