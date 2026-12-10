import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { Toggle } from "../Toggle/Toggle";
import "./ToggleWithLabels.css";

export interface ToggleWithLabelsProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "defaultChecked"> {
  /** Primary label text (16px). */
  label: string;
  /** Optional subtext below the label (14px, tertiary color). */
  subtext?: string;
  /** Figma: Checked — controlled. */
  checked?: boolean;
  /** Starting state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const ToggleWithLabels = forwardRef<HTMLButtonElement, ToggleWithLabelsProps>(
  function ToggleWithLabels({ label, subtext, checked, defaultChecked, onCheckedChange, className, ...rest }, ref) {
    const hasSubtext = !!subtext;
    const classes = [
      "ds-toggle-labels",
      hasSubtext ? "ds-toggle-labels--subtext" : "ds-toggle-labels--no-subtext",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={classes} data-testid="ds-togglewithlabels">
        <div className="ds-toggle-labels__text">
          <span className="ds-toggle-labels__label">{label}</span>
          {hasSubtext && <span className="ds-toggle-labels__subtext">{subtext}</span>}
        </div>
        <Toggle
          ref={ref}
          checked={checked}
          defaultChecked={defaultChecked}
          onCheckedChange={onCheckedChange}
          {...rest}
        />
      </div>
    );
  },
);
