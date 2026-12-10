import { forwardRef } from "react";
import type { ReactElement, SVGAttributes } from "react";
import "./SleepAreaIcon.css";

export type SleepBedType = "single-bed" | "crib" | "living-room" | "bunk-bed" | "queen-bed";

export interface SleepAreaIconProps extends SVGAttributes<SVGSVGElement> {
  type?: SleepBedType;
}

const icons: Record<SleepBedType, ReactElement> = {
  "single-bed": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.5 2.5V19C3.5 20.1 4.4 21 5.5 21H18.5C19.6 21 20.5 20.1 20.5 19V2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3.5 10H20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M7 10V6C7 5.4 7.4 5 8 5H16C16.6 5 17 5.4 17 6V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  "crib": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 10H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8 4V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 4V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M16 4V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  "living-room": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 18V10C4 8.9 4.9 8 6 8H18C19.1 8 20 8.9 20 10V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 14H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M6 8V6C6 4.9 6.9 4 8 4H16C17.1 4 18 4.9 18 6V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 18V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M20 18V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  "bunk-bed": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 3V21C3 21.6 3.4 22 4 22H20C20.6 22 21 21.6 21 21V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M3 7H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M7 3V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M17 3V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M7 12V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M17 12V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  "queen-bed": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 7V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M5 7V5C5 4.4 5.4 4 6 4H18C18.6 4 19 4.4 19 5V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

export const SleepAreaIcon = forwardRef<SVGSVGElement, SleepAreaIconProps>(function SleepAreaIcon(
  { type = "single-bed", className, ...rest },
  ref,
) {
  const classes = ["ds-sleep-area-icon", className].filter(Boolean).join(" ");
  return (
    <svg
      ref={ref}
      className={classes}
      data-testid="ds-sleep-area-icon"
      viewBox="0 0 24 24"
      fill="none"
      focusable="false"
      aria-hidden="true"
      {...rest}
    >
      {icons[type]}
    </svg>
  );
});
