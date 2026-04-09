import * as React from "react";

type IconProps = {
  size?: number;
  strokeWidth?: number;
};

export function ChevronDownIcon({ size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function CheckIcon({ size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <path d="m5 12 4.25 4.25L19 6.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} />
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
