import { ContentSwitcher } from "@/components/ContentSwitcher";
import "./HeroBanner.css";

export interface HeroBannerProps {
  title?: string;
  backgroundImage?: string;
  categoryItems?: { id: string; label: string; iconSrc?: string }[];
  defaultCategory?: string;
  onCategoryChange?: (id: string) => void;
}

export function HeroBanner({
  title = "Start Your Trip with Airbnb",
  backgroundImage,
  categoryItems = [],
  defaultCategory,
  onCategoryChange,
}: HeroBannerProps) {
  return (
    <section className="ds-hero" data-testid="ds-herobanner" style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
      <div className="ds-hero__overlay" />
      <div className="ds-hero__content">
        <h1 className="ds-hero__title">{title}</h1>
        {categoryItems.length > 0 && (
          <ContentSwitcher
            items={categoryItems}
            defaultValue={defaultCategory ?? categoryItems[0]?.id}
            onValueChange={onCategoryChange}
          />
        )}
        <form className="ds-hero__search-pill" onSubmit={(e) => e.preventDefault()}>
          <label className="ds-hero__field">
            <span className="ds-hero__field-label">Where</span>
            <input type="text" placeholder="Search destinations" className="ds-hero__field-input" />
          </label>
          <span className="ds-hero__divider" />
          <label className="ds-hero__field">
            <span className="ds-hero__field-label">Check in</span>
            <input type="text" placeholder="Add dates" className="ds-hero__field-input" />
          </label>
          <span className="ds-hero__divider" />
          <label className="ds-hero__field">
            <span className="ds-hero__field-label">Check out</span>
            <input type="text" placeholder="Add dates" className="ds-hero__field-input" />
          </label>
          <span className="ds-hero__divider" />
          <div className="ds-hero__who-group">
            <label className="ds-hero__field ds-hero__field--who">
              <span className="ds-hero__field-label">Who</span>
              <input type="text" placeholder="Add guests" className="ds-hero__field-input" />
            </label>
            <button type="submit" className="ds-hero__search-btn" aria-label="Search">
              <svg viewBox="0 0 24 24" className="ds-hero__search-icon" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" />
                <line x1="20" y1="20" x2="16.2" y2="16.2" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default HeroBanner;
