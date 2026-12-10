import "./SearchBar.css";

export type SearchBarType = "main" | "stays" | "expanded";

export interface SearchBarProps {
  type?: SearchBarType;
  className?: string;
  onSearch?: () => void;
  onGlobeClick?: () => void;
  logoSrc?: string;
}

/* ── Inline SVG icons from Figma assets ── */

function SeparatorCompact() {
  return (
    <svg
      width="1"
      height="24"
      viewBox="0 0 1 24"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <line x1="0.5" y1="0" x2="0.5" y2="24" stroke="#EBEBEB" />
    </svg>
  );
}

function SeparatorExpanded() {
  return (
    <svg
      width="1"
      height="25"
      viewBox="0 0 1 25"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <line x1="0.5" y1="0" x2="0.5" y2="25" stroke="#D3D3D3" />
    </svg>
  );
}

function SearchIconSmall() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#FF385C" />
      <circle cx="15" cy="15" r="4" stroke="white" strokeWidth="2" />
      <line
        x1="21.2929"
        y1="21.7071"
        x2="17.0503"
        y2="17.4645"
        stroke="white"
        strokeWidth="2"
      />
    </svg>
  );
}

function SearchIconLarge() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#FF385C" />
      <circle cx="22.5" cy="22.5" r="5.98611" stroke="white" strokeWidth="2.97222" />
      <line
        x1="31.9492"
        y1="32.5508"
        x2="25.5852"
        y2="26.1869"
        stroke="white"
        strokeWidth="2.97222"
      />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
      <line x1="0" y1="0.75" x2="14" y2="0.75" stroke="#222222" strokeWidth="1.5" />
      <line x1="0" y1="4.75" x2="14" y2="4.75" stroke="#222222" strokeWidth="1.5" />
      <line x1="0" y1="8.75" x2="14" y2="8.75" stroke="#222222" strokeWidth="1.5" />
    </svg>
  );
}

function AvatarCircle() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <circle cx="15" cy="15" r="15" fill="#717171" />
    </svg>
  );
}

function NotificationDot() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <circle cx="5" cy="5" r="4.5" fill="#FF385C" stroke="white" />
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg width="16" height="2" viewBox="0 0 16 2" fill="none" aria-hidden="true">
      <line x1="0" y1="1" x2="16" y2="1" stroke="#222222" strokeWidth="1.5" />
    </svg>
  );
}

function GlobeOutline() {
  return (
    <svg width="16" height="16" viewBox="0 0 17.5 17.5" fill="none" aria-hidden="true">
      <circle cx="8.75" cy="8.75" r="8" stroke="#222222" strokeWidth="1.5" />
    </svg>
  );
}

function GlobeMeridian() {
  return (
    <svg width="6" height="16" viewBox="0 0 7.5 17.5" fill="none" aria-hidden="true">
      <ellipse cx="3.75" cy="8.75" rx="3" ry="8" stroke="#222222" strokeWidth="1.5" />
    </svg>
  );
}

/* ── Sub-components ── */

function Logo({ src }: { src?: string }) {
  return (
    <div className="ds-search-bar__logo">
      {src ? (
        <img
          src={src}
          alt=""
          className="ds-search-bar__logo-img"
        />
      ) : (
        <div
          className="ds-search-bar__logo-img"
          style={{ background: "var(--color-text-tertiary)" }}
        />
      )}
    </div>
  );
}

function SearchButton({
  size,
  onClick,
}: {
  size: "small" | "large";
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className="ds-search-bar__search-btn"
      onClick={onClick}
      aria-label="Search"
    >
      {size === "small" ? <SearchIconSmall /> : <SearchIconLarge />}
    </button>
  );
}

function LoginArea({ onGlobeClick }: { onGlobeClick?: () => void }) {
  return (
    <div className="ds-search-bar__login">
      <span className="ds-search-bar__host-text">Become a Host</span>
      <button
        type="button"
        className="ds-search-bar__globe-btn"
        aria-label="Language selection"
        onClick={onGlobeClick}
      >
        <GlobeIcon />
      </button>
      <div className="ds-search-bar__avatar-area">
        <div style={{ position: "relative", width: 30, height: 30 }}>
          <AvatarCircle />
          <div style={{ position: "absolute", top: -1, right: -1 }}>
            <NotificationDot />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <GlobeOutline />
          <HamburgerIcon />
        </div>
      </div>
    </div>
  );
}

function SearchFields() {
  return (
    <div className="ds-search-bar__dropdown-fields">
      <span className="ds-search-bar__field-text">Anywhere</span>
      <SeparatorCompact />
      <span className="ds-search-bar__field-text">Any week</span>
      <SeparatorCompact />
      <span className="ds-search-bar__field-text ds-search-bar__field-text--tertiary">
        Add guests
      </span>
    </div>
  );
}

/* ── Main component ── */

export function SearchBar({
  type = "main",
  className,
  onSearch,
  onGlobeClick,
  logoSrc,
}: SearchBarProps) {
  const classes = ["ds-search-bar", `ds-search-bar--${type}`, className]
    .filter(Boolean)
    .join(" ");

  if (type === "stays") {
    return (
      <div className={classes} data-testid="ds-search-bar">
        <div className="ds-search-bar__stays-fields">
          <span className="ds-search-bar__field-text">Anywhere</span>
          <SeparatorCompact />
          <span className="ds-search-bar__field-text">Any week</span>
          <SeparatorCompact />
          <span className="ds-search-bar__field-text ds-search-bar__field-text--tertiary">
            Add guests
          </span>
        </div>
        <SearchButton size="small" onClick={onSearch} />
      </div>
    );
  }

  if (type === "expanded") {
    return (
      <div className={classes} data-testid="ds-search-bar">
        <div className="ds-search-bar__expanded-field ds-search-bar__expanded-field--where">
          <span className="ds-search-bar__expanded-label">Where</span>
          <span className="ds-search-bar__expanded-placeholder">
            Search destinations
          </span>
        </div>
        <SeparatorExpanded />
        <div className="ds-search-bar__expanded-field ds-search-bar__expanded-field--checkin">
          <span className="ds-search-bar__expanded-label">Check-in</span>
          <span className="ds-search-bar__expanded-placeholder">Add dates</span>
        </div>
        <SeparatorExpanded />
        <div className="ds-search-bar__expanded-field ds-search-bar__expanded-field--checkout">
          <span className="ds-search-bar__expanded-label">Check-out</span>
          <span className="ds-search-bar__expanded-placeholder">Add dates</span>
        </div>
        <SeparatorExpanded />
        <div className="ds-search-bar__expanded-field ds-search-bar__expanded-field--who">
          <span className="ds-search-bar__expanded-label">Who</span>
          <span className="ds-search-bar__expanded-placeholder">Add guests</span>
        </div>
        <SearchButton size="large" onClick={onSearch} />
      </div>
    );
  }

  return (
    <div className={classes} data-testid="ds-search-bar">
      <Logo src={logoSrc} />
      <div className="ds-search-bar__dropdown" style={{ boxShadow: "0px 4px 2px rgba(0, 0, 0, 0.04)" }}>
        <SearchFields />
        <SearchButton size="small" onClick={onSearch} />
      </div>
      <LoginArea onGlobeClick={onGlobeClick} />
    </div>
  );
}
