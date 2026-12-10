import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import { RadioButton } from "../RadioButton/RadioButton";
import "./RadioButtonsWithLabels.css";

export interface RadioButtonsWithLabelsProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Primary label text (16px). */
  label: string;
  /** Optional subtext below the label (14px, tertiary color). */
  subtext?: string;
}

export const RadioButtonsWithLabels = forwardRef<HTMLInputElement, RadioButtonsWithLabelsProps>(
  function RadioButtonsWithLabels({ label, subtext, className, ...rest }, ref) {
    const hasSubtext = !!subtext;
    const classes = [
      "ds-radio-labels",
      hasSubtext ? "ds-radio-labels--subtext" : "ds-radio-labels--no-subtext",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={classes} data-testid="ds-radiobuttonswithlabels">
        <RadioButton ref={ref} {...rest} />
        <div className="ds-radio-labels__text">
          <span className="ds-radio-labels__label">{label}</span>
          {hasSubtext && <span className="ds-radio-labels__subtext">{subtext}</span>}
        </div>
      </div>
    );
  },
);
