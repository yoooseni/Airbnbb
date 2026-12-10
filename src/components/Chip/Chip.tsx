import { forwardRef, useState, useCallback } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  defaultSelected?: boolean;
  children?: ReactNode;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { selected, defaultSelected = false, onClick, children, className, disabled, ...rest },
  ref,
) {
  const [unselected, setUnselected] = useState(defaultSelected ?? false);
  const isControlled = selected !== undefined;
  const isSelected = isControlled ? selected : unselected;

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!isControlled) {
        setUnselected((prev) => !prev);
      }
      onClick?.(e);
    },
    [isControlled, onClick],
  );

  const classes = ["ds-chip", isSelected && "ds-chip--selected", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-chip"
      aria-pressed={isSelected}
      disabled={disabled}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </button>
  );
});
