import { Link } from "@/components/Link";
import "./Login.css";

export interface LoginProps {
  className?: string;
  onMenuClick?: () => void;
}

export function Login({ className, onMenuClick }: LoginProps) {
  return (
    <div className={`ds-login${className ? ` ${className}` : ""}`} data-testid="ds-login">
      <span className="ds-login__host-link"><Link href="/">Become a Host</Link></span>

      <span className="ds-login__globe" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 17.5 17.5" fill="none">
          <circle cx="8.75" cy="8.75" r="8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="8.75" cy="8.75" rx="3" ry="8" stroke="currentColor" strokeWidth="1.5" />
          <line x1="0.75" y1="9" x2="16.75" y2="9" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </span>

      <button className="ds-login__menu-btn" type="button" aria-label="Menu" onClick={onMenuClick}>
        <span className="ds-login__hamburger" aria-hidden="true">
          <svg width="14" height="10" viewBox="0 0 14 9.5" fill="none">
            <line x1="0" y1="0.75" x2="14" y2="0.75" stroke="currentColor" strokeWidth="1.5" />
            <line x1="0" y1="4.75" x2="14" y2="4.75" stroke="currentColor" strokeWidth="1.5" />
            <line x1="0" y1="8.75" x2="14" y2="8.75" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>

        <span className="ds-login__avatar">
          <span className="ds-login__avatar-circle" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24.375 24.375" fill="none">
              <circle cx="12.1875" cy="12.1875" r="12.1875" fill="var(--color-neutral-07)" />
              <circle cx="12.1875" cy="9.5" r="4" fill="var(--color-bg)" />
              <ellipse cx="12.1875" cy="20" rx="7" ry="5" fill="var(--color-bg)" />
            </svg>
          </span>
          <span className="ds-login__notification-dot" />
        </span>
      </button>
    </div>
  );
}

export default Login;
