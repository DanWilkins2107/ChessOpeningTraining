import { type ReactNode, useId } from 'react';
import './HomeCardFrame.css';

const TONE_CLASS = {
  accent: 'home-card home-card-accent',
  ink: 'home-card home-card-ink',
} as const;

export type HomeCardFrameProps = {
  tone: keyof typeof TONE_CLASS;
  heading: string;
  // A card with no action stays still on hover.
  isStatic?: boolean;
  // Drawn large and faded in the corner. It should fill the box it's given.
  watermark?: ReactNode;
  children?: ReactNode;
};

// The coloured card and its heading, shared by a loaded, loading and failed card.
export function HomeCardFrame({
  tone,
  heading,
  isStatic = false,
  watermark,
  children,
}: HomeCardFrameProps) {
  const headingId = useId();
  const className = isStatic
    ? `${TONE_CLASS[tone]} home-card-static`
    : TONE_CLASS[tone];
  return (
    <section className={className} aria-labelledby={headingId}>
      {watermark && <div className="home-card-watermark">{watermark}</div>}
      <h2 id={headingId} className="home-card-heading">
        {heading}
      </h2>
      {children}
    </section>
  );
}
