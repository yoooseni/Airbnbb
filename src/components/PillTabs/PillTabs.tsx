import { forwardRef, useId, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import "./PillTabs.css";

export interface PillTabItem {
  id: string;
  label: string;
  content?: ReactNode;
  disabled?: boolean;
}

export interface PillTabsProps extends HTMLAttributes<HTMLDivElement> {
  items?: PillTabItem[];
  defaultTab?: string;
  onTabChange?: (id: string) => void;
  label?: string;
  children?: ReactNode;
}

export const PillTabs = forwardRef<HTMLDivElement, PillTabsProps>(function PillTabs(
  { items = [], defaultTab, onTabChange, label: labelProp = "Tabs", className, children, ...rest },
  ref,
) {
  const base = useId();
  const first = items.find((t) => !t.disabled)?.id ?? "";
  const [active, setActive] = useState(defaultTab ?? first);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (id: string) => {
    setActive(id);
    onTabChange?.(id);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const usable = items.map((_, i) => i).filter((i) => !items[i]?.disabled);
    if (!usable.length) return;
    const at = usable.indexOf(index);
    let target: number | undefined;
    if (e.key === "ArrowRight") target = usable[(at + 1) % usable.length];
    else if (e.key === "ArrowLeft") target = usable[(at - 1 + usable.length) % usable.length];
    else if (e.key === "Home") target = usable[0];
    else if (e.key === "End") target = usable[usable.length - 1];
    if (target === undefined) return;
    e.preventDefault();
    const item = items[target];
    if (!item) return;
    select(item.id);
    tabs.current[target]?.focus();
  };

  const classes = ["ds-pilltabs", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-pilltabs" {...rest}>
      <div role="tablist" aria-label={labelProp} className="ds-pilltabs__list">
        {items.map((item, i) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${base}-t-${item.id}`}
              ref={(node) => { tabs.current[i] = node; }}
              className={`ds-pilltabs__tab${selected ? " ds-pilltabs__tab--active" : ""}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => select(item.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${base}-p-${item.id}`}
          aria-labelledby={`${base}-t-${item.id}`}
          className="ds-pilltabs__panel"
          hidden={item.id !== active}
          tabIndex={0}
        >
          {item.content}
        </div>
      ))}
      {children}
    </div>
  );
});
