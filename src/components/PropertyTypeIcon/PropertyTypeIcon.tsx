import { forwardRef } from "react";
import type { ReactElement, SVGAttributes } from "react";
import "./PropertyTypeIcon.css";

export type PropertyIconType = "house" | "apartment" | "guesthouse" | "hotel";

export interface PropertyTypeIconProps extends SVGAttributes<SVGSVGElement> {
  type?: PropertyIconType;
}

const icons: Record<PropertyIconType, ReactElement> = {
  house: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.78 0.75L17.96 0.92L31.51 14.23L30.06 15.71L28.19 13.88V27.93C28.19 29.02 27.35 29.92 26.28 30H5.39C4.3 30 3.4 29.15 3.32 28.08V13.88L1.45 15.71L0 14.23L13.54 0.93C14.69 -0.24 16.55 -0.31 17.78 0.75ZM15.1 2.31L5.39 11.84V27.93H10.57V17.56C10.57 16.47 11.42 15.57 12.49 15.49H18.87C19.96 15.49 20.85 16.33 20.93 17.41V27.93H26.12V11.84L16.48 2.37C16.1 2 15.52 1.98 15.1 2.31ZM18.87 17.56H12.65V27.93H18.87V17.56Z" fill="currentColor"/>
    </svg>
  ),
  apartment: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 4V28C8 29.1 8.9 30 10 30H22C23.1 30 24 29.1 24 28V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 10H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8 16H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8 22H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 4V2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M16 4V2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M20 4V2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M14 30V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M18 30V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  guesthouse: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 12V26C4 27.1 4.9 28 6 28H26C27.1 28 28 27.1 28 26V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2 12L16 4L30 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 28V20C12 18.9 12.9 18 14 18H18C19.1 18 20 18.9 20 20V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 12V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M22 12V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  hotel: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 6V26C6 27.1 6.9 28 8 28H24C25.1 28 26 27.1 26 26V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 12H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M6 18H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M10 6V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M16 6V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M22 6V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M10 28V26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M16 28V26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M22 28V26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 15H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M18 15H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 21H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M18 21H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
};

export const PropertyTypeIcon = forwardRef<SVGSVGElement, PropertyTypeIconProps>(function PropertyTypeIcon(
  { type = "house", className, ...rest },
  ref,
) {
  const classes = ["ds-property-type-icon", className].filter(Boolean).join(" ");
  return (
    <svg
      ref={ref}
      className={classes}
      data-testid="ds-property-type-icon"
      viewBox="0 0 32 32"
      fill="none"
      focusable="false"
      aria-hidden="true"
      {...rest}
    >
      {icons[type]}
    </svg>
  );
});
