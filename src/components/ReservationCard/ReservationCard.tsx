import "./ReservationCard.css";

export interface ReservationCardProps {
  title?: string;
  status?: string;
  reservationCode?: string;
  thumbnailSrc?: string;
}

export function ReservationCard({
  title = "tiny house, tiny farm",
  status = "CANCELED",
  reservationCode = "XMPQKAPZ6D",
  thumbnailSrc,
}: ReservationCardProps) {
  return (
    <article className="ds-rescard" data-testid="ds-reservationcard">
      <h2 className="ds-rescard__heading">Your reservation</h2>
      <div className="ds-rescard__body">
        <div className="ds-rescard__thumb" aria-hidden="true" style={thumbnailSrc ? { backgroundImage: `url(${thumbnailSrc})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} />
        <div className="ds-rescard__info">
          <span className="ds-rescard__status">{status}</span>
          <strong className="ds-rescard__title">{title}</strong>
          <span className="ds-rescard__code">Reservation code: {reservationCode}</span>
        </div>
      </div>
    </article>
  );
}

export default ReservationCard;
