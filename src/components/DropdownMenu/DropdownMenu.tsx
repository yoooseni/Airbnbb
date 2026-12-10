import type { HTMLAttributes } from "react";
import "./DropdownMenu.css";

export interface DropdownMenuItem {
  value: string;
  label: string;
  icon?: boolean;
}

export interface DropdownMenuProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: DropdownMenuItem[];
  selected?: string;
  onSelect?: (value: string) => void;
}

export function DropdownMenu({
  items,
  selected,
  onSelect,
  className,
  ...rest
}: DropdownMenuProps) {
  const classes = ["ds-dropdown-menu", className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-testid="ds-dropdown-menu" {...rest}>
      {items.map((item) => (
        <div
          key={item.value}
          className="ds-dropdown-menu__item"
          onClick={() => onSelect?.(item.value)}
          role="option"
          aria-selected={selected === item.value}
        >
          {item.icon !== false && (
            <svg
              className="ds-dropdown-menu__cc-icon"
              width="42"
              height="31"
              viewBox="0 0 42 31"
              fill="none"
              aria-hidden
            >
              <rect
                x="1"
                y="1"
                width="40"
                height="29"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
              />
              <line
                x1="2"
                y1="7"
                x2="40"
                y2="7"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="32" cy="25" r="1" fill="currentColor" />
              <circle cx="36.0012" cy="25.0009" r="0.999835" fill="currentColor" />
            </svg>
          )}
          <span className="ds-dropdown-menu__label">{item.label}</span>
          {selected === item.value && (
            <svg
              className="ds-dropdown-menu__check"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              <path
                d="M9 16.2L5.5 12.7C5.11 12.31 4.49 12.31 4.1 12.7C3.71 13.09 3.71 13.71 4.1 14.1L8.29 18.29C8.68 18.68 9.31 18.68 9.7 18.29L20.3 7.7C20.69 7.31 20.69 6.69 20.3 6.3C19.91 5.91 19.29 5.91 18.9 6.3L9 16.2Z"
                fill="currentColor"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
