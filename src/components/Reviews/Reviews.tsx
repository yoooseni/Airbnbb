import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Reviews.css";

export interface ReviewRating {
  label: string;
  score: number;
  maxScore?: number;
}

export type ReviewsVariant = "review" | "review-scale";

export interface ReviewsProps extends HTMLAttributes<HTMLDivElement> {
  variant?: ReviewsVariant;
  authorName?: string;
  date?: string;
  comment?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  ratings?: ReviewRating[];
}

export const Reviews = forwardRef<HTMLDivElement, ReviewsProps>(function Reviews(
  {
    variant = "review",
    authorName = "",
    date = "",
    comment = "",
    avatarSrc,
    avatarAlt = "",
    ratings = [],
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-reviews", `ds-reviews--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-reviews" {...rest}>
      {variant === "review" && (
        <>
          <div className="ds-reviews__header">
            <div className="ds-reviews__avatar">
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt={avatarAlt}
                  className="ds-reviews__avatar-img"
                />
              ) : (
                <div className="ds-reviews__avatar-placeholder" />
              )}
            </div>
            <div className="ds-reviews__meta">
              <span className="ds-reviews__author">{authorName}</span>
              <span className="ds-reviews__date">{date}</span>
            </div>
          </div>
          <p className="ds-reviews__comment">{comment}</p>
        </>
      )}
      {variant === "review-scale" && (
        <>
          {ratings.map((rating) => {
            const max = rating.maxScore ?? 5;
            const pct = Math.min(100, (rating.score / max) * 100);
            return (
              <div key={rating.label} className="ds-reviews__scale-row">
                <span className="ds-reviews__scale-label">{rating.label}</span>
                <div className="ds-reviews__scale-bar-group">
                  <div className="ds-reviews__scale-track">
                    <div
                      className="ds-reviews__scale-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="ds-reviews__scale-score">
                    {rating.score}
                  </span>
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
});
