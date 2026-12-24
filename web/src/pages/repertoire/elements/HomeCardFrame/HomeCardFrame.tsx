import { type ReactNode, useId } from 'react';
import './HomeCardFrame.css';

const TONE_CLASS = {
  accent: 'home-card home-card-accent',
  ink: 'home-card home-card-ink',
} as const;

export type HomeCardFrameProps = {
  tone: keyof typeof TONE_CLASS;
  heading: string;
  // Drawn large and faded in the corner. It should fill the box it's given.
  watermark?: ReactNode;
  children?: ReactNode;
};

// The coloured card and its heading, shared by a loaded, loading and failed card.
export function HomeCardFrame({
  tone,
  heading,
  watermark,
  children,
}: HomeCardFrameProps) {
  const headingId = useId();
  return (
    <section className={TONE_CLASS[tone]} aria-labelledby={headingId}>
      {watermark && <div className="home-card-watermark">{watermark}</div>}
      <h2 id={headingId} className="home-card-heading">
        {heading}
      </h2>
      {children}
    </section>
  );
}
