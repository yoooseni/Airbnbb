import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Callout.css";

export type CalloutVariant = "highlight" | "cancelation";

export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: CalloutVariant;
  image?: ReactNode;
  title?: ReactNode;
  children?: ReactNode;
}

function HouseIcon() {
  return (
    <svg
      width="30.8792"
      height="30.3859"
      viewBox="0 0 30.8792 30.3859"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      focusable="false"
    >
      <path
        d="M9.43586 2.57081L3.41296 10.1451L15.5663 25.7143L27.4741 10.1451L21.3296 2.57081H9.43586Z"
        fill="var(--color-warning)"
      />
      <mask
        id="callout-icon-mask"
        fill="white"
      >
        <path d="M15.4415 30.3859L0.0664263 9.79045L30.8082 9.79045L15.4415 30.3859Z" />
      </mask>
      <path
        d="M15.4415 30.3859L0.0664257 9.79045L30.8082 9.79045L15.4415 30.3859Z"
        strokeWidth="2.38321"
        stroke="var(--color-primary-active)"
        mask="url(#callout-icon-mask)"
      />
      <path
        d="M0.452094 10.126L8.6324 0.595801H21.9103L30.435 10.13"
        strokeWidth="1.1916"
        stroke="var(--color-primary-active)"
      />
      <path
        d="M8.77777 0.782981L15.4484 29.542L22.1054 0.782981"
        strokeWidth="1.1916"
        stroke="var(--color-primary-active)"
      />
    </svg>
  );
}

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { variant = "highlight", image, title, className, children, ...rest },
  ref,
) {
  const classes = ["ds-callout", `ds-callout--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      {variant === "highlight" && (
        <>
          <div className="ds-callout__content">{children}</div>
          <div className="ds-callout__icon">
            <HouseIcon />
          </div>
        </>
      )}
      {variant === "cancelation" && (
        <>
          {title && <div className="ds-callout__title">{title}</div>}
          <div className="ds-callout__body">
            <div className="ds-callout__image">
              {image ?? <div className="ds-callout__image-placeholder" />}
            </div>
            <div className="ds-callout__text">{children}</div>
          </div>
        </>
      )}
    </div>
  );
});
