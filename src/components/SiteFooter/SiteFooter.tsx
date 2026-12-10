import "./SiteFooter.css";

export interface SiteFooterProps {
  inspirationTabs?: string[];
  places?: [string, string][];
  supportLinks?: string[];
  hostingLinks?: string[];
  airbnbLinks?: string[];
}

export function SiteFooter({
  inspirationTabs = ["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"],
  places = [
    ["Canmore", "Apartment rentals"], ["Benalmádena", "House rentals"], ["Marbella", "Villa rentals"],
    ["Mijas", "Flat rentals"], ["Prescott", "Cabin rentals"], ["Scottsdale", "Mansion rentals"],
    ["Tucson", "Villa rentals"], ["Jasper", "Cabin rentals"], ["Mountain View", "Cabin rentals"],
    ["Devonport", "Cottage rentals"], ["Mallacoota", "Beach house rentals"], ["Ibiza", "Holiday rentals"],
    ["Anaheim", "Flat rentals"], ["Monterey", "Bungalow rentals"], ["Paso Robles", "Cottage rentals"],
    ["Santa Barbara", "Cottage rentals"], ["Sonoma", "Cabin rentals"],
  ],
  supportLinks = ["Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern"],
  hostingLinks = ["Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co‑host", "Refer a host"],
  airbnbLinks = ["2026 Summer Release", "Newsroom", "Careers", "Investors", "Gift cards", "Airbnb.org emergency stays"],
}: SiteFooterProps) {
  return (
    <footer className="ds-sitefooter" data-testid="ds-sitefooter">
      <div className="ds-sitefooter__inner">
        <section className="ds-sitefooter__inspiration">
          <h2 className="ds-sitefooter__inspiration-title">Inspiration for future getaways</h2>
          <div className="ds-sitefooter__tabs">
            {inspirationTabs.map((tab, i) => (
              <button key={tab} type="button" className={`ds-sitefooter__tab${i === 0 ? " ds-sitefooter__tab--active" : ""}`} onClick={() => {}}>{tab}</button>
            ))}
          </div>
          <div className="ds-sitefooter__places">
            {places.map(([city, type]) => (
              <div key={city} className="ds-sitefooter__place">
                <a href="/" className="ds-sitefooter__place-link">{city}</a>
                <span>{type}</span>
              </div>
            ))}
            <button type="button" className="ds-sitefooter__show-more" onClick={() => {}}>Show more</button>
          </div>
        </section>

        <section className="ds-sitefooter__sitemap">
          <div className="ds-sitefooter__sitemap-col">
            <h3>Support</h3>
            {supportLinks.map((l) => <a key={l} href="/" className="ds-sitefooter__link">{l}</a>)}
          </div>
          <div className="ds-sitefooter__sitemap-col">
            <h3>Hosting</h3>
            {hostingLinks.map((l) => <a key={l} href="/" className="ds-sitefooter__link">{l}</a>)}
          </div>
          <div className="ds-sitefooter__sitemap-col">
            <h3>Airbnb</h3>
            {airbnbLinks.map((l) => <a key={l} href="/" className="ds-sitefooter__link">{l}</a>)}
          </div>
        </section>

        <div className="ds-sitefooter__legal">
          <div className="ds-sitefooter__legal-left">
            <span>© 2026 Airbnb, Inc.</span>
            <span className="ds-sitefooter__sep">·</span>
            <a href="/" className="ds-sitefooter__link">Privacy</a>
            <span className="ds-sitefooter__sep">·</span>
            <a href="/" className="ds-sitefooter__link">Terms</a>
            <span className="ds-sitefooter__sep">·</span>
            <a href="/" className="ds-sitefooter__link">Your Privacy Choices</a>
          </div>
          <div className="ds-sitefooter__legal-right">
            <button type="button" className="ds-sitefooter__globe" onClick={() => {}}>
              <svg viewBox="0 0 24 24" className="ds-sitefooter__globe-icon" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9.5" />
                <path d="M2.5 12h19" />
                <path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19Z" />
              </svg>
              English (US)
            </button>
            <button type="button" className="ds-sitefooter__currency" onClick={() => {}}>HK$ HKD</button>
            <div className="ds-sitefooter__social">
              <a href="/" aria-label="Facebook"><svg viewBox="0 0 24 24" className="ds-sitefooter__social-icon" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg></a>
              <a href="/" aria-label="Twitter"><svg viewBox="0 0 24 24" className="ds-sitefooter__social-icon" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg></a>
              <a href="/" aria-label="Instagram"><svg viewBox="0 0 24 24" className="ds-sitefooter__social-icon" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
