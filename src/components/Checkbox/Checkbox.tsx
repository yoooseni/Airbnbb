import { forwardRef, useEffect, useId, useRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { assignRefs } from "../../lib/refs";
import "./Checkbox.css";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Figma: Indeterminate */
  indeterminate?: boolean;
  /** Figma: Invalid */
  invalid?: boolean;
  /** The text shown next to the box. If it is not given, children is used instead. */
  label?: string;
  children?: ReactNode;
  /** Figma: Size variant — controls text size and alignment */
  size?: "medium" | "small";
  /** Figma: Sub Text — description shown below the label (medium only) */
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { indeterminate = false, invalid = false, label, className, children, size = "medium", description, id: idProp, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const input = useRef<HTMLInputElement | null>(null);
  const text = label ?? children;

  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const classes = [
    "ds-checkbox",
    `ds-checkbox--${size}`,
    invalid && "ds-checkbox--invalid",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={classes} data-testid="ds-checkbox">
      <input
        ref={assignRefs(ref, input)}
        id={id}
        type="checkbox"
        className="ds-checkbox__input"
        aria-invalid={invalid || undefined}
        {...rest}
      />
      <span className="ds-checkbox__box" aria-hidden="true">
        <svg
          className="ds-checkbox__check"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 14.78L7.22 12L6.27333 12.94L10 16.6667L18 8.66667L17.06 7.72667L10 14.78Z"
            fill="currentColor"
          />
        </svg>
      </span>
      {text ? (
        <span className="ds-checkbox__content">
          <span className="ds-checkbox__label">{text}</span>
          {description && size === "medium" ? (
            <span className="ds-checkbox__description">{description}</span>
          ) : null}
        </span>
      ) : null}
    </label>
  );
});
