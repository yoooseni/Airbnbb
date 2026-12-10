import { forwardRef } from "react";
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardType =
  | "default"
  | "sleep"
  | "reservation"
  | "confirmation"
  | "discount"
  | "map";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  cardType?: CardType;
  isFavorited?: boolean;
  onFavoriteToggle?: (favorited: boolean) => void;
  onReserveClick?: () => void;
  title?: string;
  subtitle?: string;
  dates?: string;
  price?: string;
  originalPrice?: string;
  totalPrice?: string;
  pricePerNight?: string;
  rating?: string;
  reviewCount?: string;
  superhost?: boolean;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  lineItems?: { label: string; amount: string; isDiscount?: boolean }[];
  totalLabel?: string;
  totalAmount?: string;
  propertyType?: string;
  propertyName?: string;
  protectionBadge?: ReactNode;
  onMapExpandClick?: () => void;
  children?: ReactNode;
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
        fill={filled ? "var(--color-text)" : "var(--color-text)"}
        fillOpacity={filled ? 0.8 : 0.3}
        stroke="var(--color-bg)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      width="14"
      height="13.36"
      viewBox="0 0 13.9913 13.3556"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z"
        fill="var(--color-text)"
      />
    </svg>
  );
}

function CarouselDots() {
  return (
    <svg
      width="49"
      height="6"
      viewBox="0 0 49 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="3" cy="3" r="3" fill="var(--color-bg)" />
      <circle cx="14" cy="3" r="3" fill="var(--color-border)" />
      <circle cx="25" cy="3" r="3" fill="var(--color-border)" />
      <circle cx="36" cy="3" r="3" fill="var(--color-border)" />
      <circle cx="47" cy="3" r="2" fill="var(--color-border)" />
    </svg>
  );
}

function DotSeparator() {
  return (
    <svg
      width="2"
      height="2"
      viewBox="0 0 2 2"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="1" cy="1" r="1" fill="var(--color-text-tertiary)" />
    </svg>
  );
}

function MapExpandIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="12" fill="var(--color-text)" fillOpacity="0.3" />
      <path
        d="M15.5 9.205L14.795 8.5L12 11.295L9.205 8.5L8.5 9.205L11.295 12L8.5 14.795L9.205 15.5L12 12.705L14.795 15.5L15.5 14.795L12.705 12L15.5 9.205Z"
        fill="var(--color-bg)"
      />
    </svg>
  );
}

function FavoriteButton({
  isFavorited,
  onClick,
}: {
  isFavorited: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="ds-card__favorite"
      onClick={onClick}
      aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={isFavorited}
    >
      <HeartIcon filled={isFavorited} />
    </button>
  );
}

function RatingRow({
  rating,
  reviewCount,
}: {
  rating: string;
  reviewCount?: string;
}) {
  return (
    <div className="ds-card__rating">
      <StarIcon />
      <span>{rating}</span>
      {reviewCount && (
        <>
          <DotSeparator />
          <span className="ds-card__review-count">{reviewCount}</span>
        </>
      )}
    </div>
  );
}

function PriceLine({
  price,
  pricePerNight,
}: {
  price: string;
  pricePerNight?: string;
}) {
  return (
    <div className="ds-card__price">
      <strong>{price}</strong>
      {pricePerNight && <span>{pricePerNight}</span>}
    </div>
  );
}

function DefaultCard({
  title,
  subtitle,
  dates,
  price,
  rating,
  reviewCount,
  isFavorited,
  onFavoriteToggle,
}: Pick<
  CardProps,
  | "title"
  | "subtitle"
  | "dates"
  | "price"
  | "rating"
  | "reviewCount"
  | "isFavorited"
  | "onFavoriteToggle"
>) {
  return (
    <>
      <div className="ds-card__image">
        <CarouselDots />
      </div>
      <FavoriteButton
        isFavorited={isFavorited ?? false}
        onClick={() => onFavoriteToggle?.(!isFavorited)}
      />
      <div className="ds-card__body">
        <div className="ds-card__info">
          <div className="ds-card__header-row">
            <p className="ds-card__title">{title}</p>
            <RatingRow rating={rating ?? ""} reviewCount={reviewCount} />
          </div>
          {subtitle && (
            <p className="ds-card__subtitle">{subtitle}</p>
          )}
          {dates && <p className="ds-card__dates">{dates}</p>}
        </div>
        <PriceLine price={price ?? ""} pricePerNight=" night" />
      </div>
    </>
  );
}

function SleepCard({
  title,
  subtitle,
  isFavorited,
  onFavoriteToggle,
}: Pick<CardProps, "title" | "subtitle" | "isFavorited" | "onFavoriteToggle">) {
  return (
    <>
      <div className="ds-card__image" />
      <FavoriteButton
        isFavorited={isFavorited ?? false}
        onClick={() => onFavoriteToggle?.(!isFavorited)}
      />
      <div className="ds-card__body ds-card__body--sleep">
        <p className="ds-card__sleep-title">{title}</p>
        <p className="ds-card__sleep-subtitle">{subtitle}</p>
      </div>
    </>
  );
}

function ReservationCard({
  pricePerNight,
  originalPrice,
  rating,
  reviewCount,
  checkIn,
  checkOut,
  guests,
  lineItems,
  totalLabel,
  totalAmount,
  onReserveClick,
}: Pick<
  CardProps,
  | "pricePerNight"
  | "originalPrice"
  | "rating"
  | "reviewCount"
  | "checkIn"
  | "checkOut"
  | "guests"
  | "lineItems"
  | "totalLabel"
  | "totalAmount"
  | "onReserveClick"
>) {
  return (
    <>
      <div className="ds-card__reservation-header">
        {originalPrice && (
          <div className="ds-card__price-strikethrough">
            <span className="ds-card__price-original">{originalPrice}</span>
            <div className="ds-card__strike-line" />
          </div>
        )}
        <div className="ds-card__price-current-row">
          <span className="ds-card__price-large">{pricePerNight}</span>
          <span className="ds-card__price-unit"> night</span>
        </div>
        <RatingRow rating={rating ?? ""} reviewCount={reviewCount} />
      </div>
      <div className="ds-card__date-picker">
        <div className="ds-card__date-box">
          <span className="ds-card__date-label">CHECK-IN</span>
          <span className="ds-card__date-value">{checkIn}</span>
        </div>
        <div className="ds-card__date-box ds-card__date-box--right">
          <span className="ds-card__date-label">CHECKOUT</span>
          <span className="ds-card__date-value">{checkOut}</span>
        </div>
      </div>
      <div className="ds-card__date-picker">
        <div className="ds-card__date-box ds-card__date-box--full">
          <span className="ds-card__date-label">GUESTS</span>
          <span className="ds-card__date-value">{guests}</span>
        </div>
      </div>
      <button
        type="button"
        className="ds-card__reserve-btn"
        onClick={onReserveClick}
      >
        Reserve
      </button>
      <p className="ds-card__note">You won't be charged yet</p>
      {lineItems && lineItems.length > 0 && (
        <div className="ds-card__price-breakdown">
          {lineItems.map((item) => (
            <div key={item.label} className="ds-card__line-item">
              <span className="ds-card__line-item-label">{item.label}</span>
              <span
                className={
                  item.isDiscount
                    ? "ds-card__line-item-amount ds-card__line-item-amount--discount"
                    : "ds-card__line-item-amount"
                }
              >
                {item.amount}
              </span>
            </div>
          ))}
        </div>
      )}
      <div className="ds-card__divider" />
      <div className="ds-card__total-row">
        <span className="ds-card__total-label">{totalLabel}</span>
        <span className="ds-card__total-amount">{totalAmount}</span>
      </div>
    </>
  );
}

function ConfirmationCard({
  title,
  propertyType,
  rating,
  reviewCount,
  superhost,
  protectionBadge,
  lineItems,
  totalLabel,
  totalAmount,
}: Pick<
  CardProps,
  | "title"
  | "propertyType"
  | "rating"
  | "reviewCount"
  | "superhost"
  | "protectionBadge"
  | "lineItems"
  | "totalLabel"
  | "totalAmount"
>) {
  return (
    <>
      <div className="ds-card__confirmation-top">
        <div className="ds-card__confirmation-image" />
        <div className="ds-card__confirmation-info">
          {propertyType && (
            <p className="ds-card__property-type">{propertyType}</p>
          )}
          <p className="ds-card__confirmation-title">{title}</p>
          <div className="ds-card__confirmation-meta">
            <RatingRow rating={rating ?? ""} reviewCount={reviewCount ? `(${reviewCount} reviews)` : undefined} />
            <DotSeparator />
            {superhost && (
              <div className="ds-card__superhost-inline">
                <span className="ds-card__superhost-text">Superhost</span>
              </div>
            )}
          </div>
          {protectionBadge && (
            <p className="ds-card__protection">
              Your booking is protected by{" "}
              <span className="ds-card__protection-logo">{protectionBadge}</span>
            </p>
          )}
        </div>
      </div>
      <div className="ds-card__divider" />
      <p className="ds-card__section-title">Price details</p>
      {lineItems && lineItems.length > 0 && (
        <div className="ds-card__price-breakdown">
          {lineItems.map((item) => (
            <div key={item.label} className="ds-card__line-item">
              <span className="ds-card__line-item-label">{item.label}</span>
              <span className="ds-card__line-item-amount">{item.amount}</span>
            </div>
          ))}
        </div>
      )}
      <div className="ds-card__divider" />
      <div className="ds-card__total-row">
        <span className="ds-card__total-label">{totalLabel}</span>
        <span className="ds-card__total-amount">{totalAmount}</span>
      </div>
    </>
  );
}

function DiscountCard({
  title,
  subtitle,
  dates,
  price,
  originalPrice,
  totalPrice,
  rating,
  reviewCount,
  superhost,
  isFavorited,
  onFavoriteToggle,
}: Pick<
  CardProps,
  | "title"
  | "subtitle"
  | "dates"
  | "price"
  | "originalPrice"
  | "totalPrice"
  | "rating"
  | "reviewCount"
  | "superhost"
  | "isFavorited"
  | "onFavoriteToggle"
>) {
  return (
    <>
      <div className="ds-card__image ds-card__image--tall">
        <CarouselDots />
      </div>
      {superhost && (
        <div className="ds-card__badge">Superhost</div>
      )}
      <FavoriteButton
        isFavorited={isFavorited ?? false}
        onClick={() => onFavoriteToggle?.(!isFavorited)}
      />
      <div className="ds-card__body">
        <div className="ds-card__info">
          <div className="ds-card__header-row">
            <p className="ds-card__title">{title}</p>
            <RatingRow rating={rating ?? ""} reviewCount={reviewCount ? `(${reviewCount})` : undefined} />
          </div>
          {subtitle && (
            <p className="ds-card__subtitle">{subtitle}</p>
          )}
          {dates && <p className="ds-card__dates">{dates}</p>}
        </div>
        <div className="ds-card__price-row">
          {originalPrice && (
            <>
              <div className="ds-card__price-strikethrough">
                <span className="ds-card__price-original">{originalPrice}</span>
                <div className="ds-card__strike-line" />
              </div>
            </>
          )}
          <PriceLine price={price ?? ""} pricePerNight=" night" />
          {totalPrice && (
            <>
              <DotSeparator />
              <span className="ds-card__total-price">{totalPrice}</span>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function MapCard({
  title,
  price,
  dates,
  rating,
  isFavorited,
  onFavoriteToggle,
  onMapExpandClick,
}: Pick<
  CardProps,
  "title" | "price" | "dates" | "rating" | "isFavorited" | "onFavoriteToggle" | "onMapExpandClick"
>) {
  return (
    <>
      <div className="ds-card__image ds-card__image--map">
        <FavoriteButton
          isFavorited={isFavorited ?? false}
          onClick={() => onFavoriteToggle?.(!isFavorited)}
        />
        <button type="button" className="ds-card__map-expand" onClick={onMapExpandClick} aria-label="Expand map">
          <MapExpandIcon />
        </button>
        <div className="ds-card__carousel-dots-overlay">
          <CarouselDots />
        </div>
      </div>
      <div className="ds-card__map-bottom">
        <p className="ds-card__title">{title}</p>
        <div className="ds-card__map-price-row">
          <PriceLine price={price ?? ""} pricePerNight=" night" />
          <DotSeparator />
          <span className="ds-card__map-dates">{dates}</span>
        </div>
        <RatingRow rating={rating ?? ""} />
      </div>
    </>
  );
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    cardType = "default",
    isFavorited = false,
    onFavoriteToggle,
    onReserveClick,
    title,
    subtitle,
    dates,
    price,
    originalPrice,
    totalPrice,
    pricePerNight,
    rating,
    reviewCount,
    superhost,
    checkIn,
    checkOut,
    guests,
    lineItems,
    totalLabel,
    totalAmount,
    propertyType,
    protectionBadge,
    className,
    children,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-card",
    `ds-card--${cardType}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const renderContent = () => {
    switch (cardType) {
      case "sleep":
        return (
          <SleepCard
            title={title}
            subtitle={subtitle}
            isFavorited={isFavorited}
            onFavoriteToggle={onFavoriteToggle}
          />
        );
      case "reservation":
        return (
          <ReservationCard
            pricePerNight={pricePerNight}
            originalPrice={originalPrice}
            rating={rating}
            reviewCount={reviewCount}
            checkIn={checkIn}
            checkOut={checkOut}
            guests={guests}
            lineItems={lineItems}
            totalLabel={totalLabel}
            totalAmount={totalAmount}
            onReserveClick={onReserveClick}
          />
        );
      case "confirmation":
        return (
          <ConfirmationCard
            title={title}
            propertyType={propertyType}
            rating={rating}
            reviewCount={reviewCount}
            superhost={superhost}
            protectionBadge={protectionBadge}
            lineItems={lineItems}
            totalLabel={totalLabel}
            totalAmount={totalAmount}
          />
        );
      case "discount":
        return (
          <DiscountCard
            title={title}
            subtitle={subtitle}
            dates={dates}
            price={price}
            originalPrice={originalPrice}
            totalPrice={totalPrice}
            rating={rating}
            reviewCount={reviewCount}
            superhost={superhost}
            isFavorited={isFavorited}
            onFavoriteToggle={onFavoriteToggle}
          />
        );
      case "map":
        return (
          <MapCard
            title={title}
            price={price}
            dates={dates}
            rating={rating}
            isFavorited={isFavorited}
            onFavoriteToggle={onFavoriteToggle}
          />
        );
      default:
        return (
          <DefaultCard
            title={title}
            subtitle={subtitle}
            dates={dates}
            price={price}
            rating={rating}
            reviewCount={reviewCount}
            isFavorited={isFavorited}
            onFavoriteToggle={onFavoriteToggle}
          />
        );
    }
  };

  return (
    <div
      ref={ref}
      className={classes}
      data-testid="ds-card"
      {...rest}
    >
      {children ?? renderContent()}
    </div>
  );
});
