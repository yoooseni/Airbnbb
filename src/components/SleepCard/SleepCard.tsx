import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./SleepCard.css";
import { SleepAreaIcon, type SleepBedType } from "../SleepAreaIcon/SleepAreaIcon";

export interface SleepCardProps extends HTMLAttributes<HTMLDivElement> {
  bedType?: SleepBedType;
  title?: string;
  subtitle?: string;
}

export const SleepCard = forwardRef<HTMLDivElement, SleepCardProps>(function SleepCard(
  { bedType = "queen-bed", title = "Bedroom 1", subtitle = "1 queen bed", className, ...rest },
  ref,
) {
  const classes = ["ds-sleep-card", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-sleep-card" {...rest}>
      <SleepAreaIcon type={bedType} className="ds-sleep-card__icon" />
      <div className="ds-sleep-card__text">
        <span className="ds-sleep-card__title">{title}</span>
        <span className="ds-sleep-card__subtitle">{subtitle}</span>
      </div>
    </div>
  );
});
