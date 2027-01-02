import { type ReactNode, useId } from 'react';
import './HomeCardFrame.css';

export type HomeCardFrameProps = {
  tone: 'accent' | 'ink';
  heading: string;
  // Drawn large and faded in the corner. It should fill the box it's given.
  watermark?: ReactNode;
  children?: ReactNode;
};

export function HomeCardFrame({
  tone,
  heading,
  watermark,
  children,
}: HomeCardFrameProps) {
  const headingId = useId();
  const className = {
    accent: 'home-card home-card-accent',
    ink: 'home-card home-card-ink',
  }[tone];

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
