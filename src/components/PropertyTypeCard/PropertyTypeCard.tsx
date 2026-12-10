import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import "./PropertyTypeCard.css";
import { PropertyTypeIcon, type PropertyIconType } from "../PropertyTypeIcon/PropertyTypeIcon";

export interface PropertyTypeCardProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  iconType?: PropertyIconType;
  label?: string;
  selected?: boolean;
}

export const PropertyTypeCard = forwardRef<HTMLButtonElement, PropertyTypeCardProps>(function PropertyTypeCard(
  { iconType = "house", label = "House", selected = false, className, onClick, ...rest },
  ref,
) {
  const classes = [
    "ds-property-type-card",
    selected && "ds-property-type-card--selected",
    className,
  ].filter(Boolean).join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-property-type-card"
      aria-pressed={selected}
      onClick={onClick}
      {...rest}
    >
      <PropertyTypeIcon type={iconType} className="ds-property-type-card__icon" />
      <span className="ds-property-type-card__label">{label}</span>
    </button>
  );
});
