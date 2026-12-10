import { Link } from "@/components/Link";
import "./AirbnbLogo.css";

export interface AirbnbLogoProps {
  className?: string;
}

export function AirbnbLogo({ className }: AirbnbLogoProps) {
  return (
    <span className={`ds-airbnb-logo${className ? ` ${className}` : ""}`} data-testid="ds-airbnb-logo">
      <Link href="/">
        <img className="ds-airbnb-logo__img" src="/airbnb-logo.svg" alt="Airbnb" />
      </Link>
    </span>
  );
}

export default AirbnbLogo;
