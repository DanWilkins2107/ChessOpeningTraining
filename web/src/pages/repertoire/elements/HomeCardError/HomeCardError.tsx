import { useId } from 'react';
import '../HomeCard/HomeCard.css';
import './HomeCardError.css';

type HomeCardErrorProps = {
  tone: 'accent' | 'ink';
  heading: string;
  message: string;
};

function WarningIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect x="10.75" y="5.5" width="2.5" height="8.5" rx="1.25" fill="currentColor" />
      <circle cx="12" cy="17.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

function WarningWatermark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="home-card-error-watermark"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="10.75"
        y="5.5"
        width="2.5"
        height="8.5"
        rx="1.25"
        fill="currentColor"
      />
      <circle cx="12" cy="17.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function HomeCardError({ tone, heading, message }: HomeCardErrorProps) {
  const headingId = useId();
  return (
    <section
      className={`home-card home-card-${tone} home-card-error`}
      aria-labelledby={headingId}
    >
      <WarningWatermark />
      <h2 id={headingId} className="home-card-heading">
        {heading}
      </h2>
      <p className="home-card-error-message" role="alert">
        <WarningIcon className="home-card-error-icon" />
        {message}
      </p>
    </section>
  );
}
