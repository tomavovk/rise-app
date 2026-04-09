import * as React from "react";

type IconProps = {
  size?: number;
  strokeWidth?: number;
};

export function SpinnerIcon({ size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className="rssc-spinner"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
    >
      <circle cx="12" cy="12" opacity="0.2" r="8" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M20 12a8 8 0 0 0-8-8" stroke="currentColor" strokeLinecap="round" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function SearchIcon({ size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <circle cx="11" cy="11" r="6.25" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="m16 16 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function CloseIcon({ size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <path d="M6 6 18 18" stroke="currentColor" strokeLinecap="round" strokeWidth={strokeWidth} />
      <path d="M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth={strokeWidth} />
    </svg>
  );
}
