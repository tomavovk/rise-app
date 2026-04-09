import * as React from "react";

type IconProps = {
  size?: number;
  strokeWidth?: number;
};

export function CheckMarkIcon({ size = 12, strokeWidth = 2 }: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <path d="m5 12 4.25 4.25L19 6.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function IndeterminateIcon({ size = 12, strokeWidth = 2 }: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <path d="M6 12h12" stroke="currentColor" strokeLinecap="round" strokeWidth={strokeWidth} />
    </svg>
  );
}
