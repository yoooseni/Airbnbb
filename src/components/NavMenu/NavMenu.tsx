import type { HTMLAttributes } from "react";
import "./NavMenu.css";

export interface NavMenuItem {
  label: string;
  href?: string;
  bold?: boolean;
}

export interface NavMenuProps extends HTMLAttributes<HTMLDivElement> {
  items: NavMenuItem[];
  dividers?: number[];
}

export function NavMenu({ items, dividers = [], className, ...rest }: NavMenuProps) {
  const classes = ["ds-nav-menu", className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-testid="ds-nav-menu" {...rest}>
      {items.map((item, index) => (
        <div key={index}>
          <a
            className={`ds-nav-menu__item ${item.bold ? "ds-nav-menu__item--bold" : ""}`}
            href={item.href}
          >
            {item.label}
          </a>
          {dividers.includes(index) && <div className="ds-nav-menu__divider" />}
        </div>
      ))}
    </div>
  );
}
