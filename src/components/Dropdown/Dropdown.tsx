import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Dropdown.css";

export interface DropdownProps extends Omit<HTMLAttributes<HTMLDivElement>, "onClick"> {
  label?: string;
  icon?: boolean;
  loading?: boolean;
  disabled?: boolean;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onClick?: () => void;
  onValueChange?: (value: string) => void;
}

export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(function Dropdown(
  {
    label,
    icon = true,
    loading = false,
    disabled = false,
    placeholder = "Placeholder text",
    value,
    defaultValue,
    onClick,
    onValueChange,
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-dropdown", className].filter(Boolean).join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      data-testid="ds-dropdown"
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {label ? <span className="ds-dropdown__label">{label}</span> : null}
      <div className="ds-dropdown__field" onClick={disabled ? undefined : onClick}>
        <span className="ds-dropdown__text">{value ?? defaultValue ?? placeholder}</span>
        <div className="ds-dropdown__icons">
          {loading ? (
            <svg
              className="ds-dropdown__ellipsis"
              width="36"
              height="8"
              viewBox="0 0 36 8"
              fill="none"
              aria-hidden
            >
              <circle cx="4" cy="4" r="4" fill="white" />
              <circle cx="18" cy="4" r="4" fill="#B0B0B0" />
              <circle cx="32" cy="4" r="4" fill="#222222" />
            </svg>
          ) : icon ? (
            <svg
              className="ds-dropdown__chevron"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden
            >
              <path
                d="M2.66667 6L8 11.3333L13.3333 6"
                stroke="currentColor"
                strokeWidth="1.77778"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : null}
        </div>
      </div>
    </div>
  );
});
