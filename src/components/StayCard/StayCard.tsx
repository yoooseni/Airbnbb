import "./StayCard.css";

export interface StayCardProps {
  city?: string;
  rating?: string;
  location?: string;
  dates?: string;
  pricePerNight?: string;
  imageSrc?: string;
  onFavoriteClick?: () => void;
}

export function StayCard({
  city = "Groveland, California",
  rating = "4.91",
  location = "Yosemite National Park",
  dates = "Oct 23 – 28",
  pricePerNight = "$289",
  imageSrc,
  onFavoriteClick,
}: StayCardProps) {
  return (
    <article className="ds-staycard" data-testid="ds-staycard">
      <div className="ds-staycard__image" style={imageSrc ? { backgroundImage: `url(${imageSrc})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
        <button className="ds-staycard__heart" aria-label="Save to wishlists" type="button" onClick={onFavoriteClick}>
          <svg viewBox="0 0 24 24" className="ds-staycard__heart-icon" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20.4s-7.5-4.6-9.5-9.1C1 7.9 3.1 4.5 6.8 4.5c2.1 0 3.9 1.1 5.2 2.8 1.3-1.7 3.1-2.8 5.2-2.8 3.7 0 5.8 3.4 4.3 6.8-2 4.5-9.5 9.1-9.5 9.1Z" />
          </svg>
        </button>
        <div className="ds-staycard__dots">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`ds-staycard__dot${i === 0 ? " ds-staycard__dot--active" : ""}`} />
          ))}
        </div>
      </div>
      <div className="ds-staycard__body">
        <div className="ds-staycard__row-top">
          <h3 className="ds-staycard__city">{city}</h3>
          <span className="ds-staycard__rating">
            <svg viewBox="0 0 24 24" className="ds-staycard__star" fill="currentColor" aria-hidden="true">
              <path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.6L12 17.3l-5.9 3.2 1.2-6.6-4.8-4.6 6.6-.9L12 2.4Z" />
            </svg>
            {rating}
          </span>
        </div>
        <p className="ds-staycard__location">{location}</p>
        <p className="ds-staycard__dates">{dates}</p>
        <p className="ds-staycard__price">
          <strong>{pricePerNight}</strong> night
        </p>
      </div>
    </article>
  );
}

export default StayCard;
