// An exclamation mark in a circle, drawn in the text colour.
export function WarningIcon({ className }: { className: string }) {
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
