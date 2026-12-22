import { type ReactNode, useId } from 'react';
import { Link } from 'react-router-dom';
import './HomeCard.css';

const TONE_CLASS = {
  accent: 'home-card home-card-accent',
  ink: 'home-card home-card-ink',
} as const;

type HomeCardProps = {
  tone: keyof typeof TONE_CLASS;
  piece: string;
  heading: string;
  stats: string[];
  action: { to: string; label: string };
  children?: ReactNode;
};

export function HomeCard({
  tone,
  piece,
  heading,
  stats,
  action,
  children,
}: HomeCardProps) {
  const headingId = useId();
  return (
    <section className={TONE_CLASS[tone]} aria-labelledby={headingId}>
      <img src={piece} alt="" className="home-card-piece" />
      <h2 id={headingId} className="home-card-heading">
        {heading}
      </h2>
      {stats.map((stat) => (
        <p key={stat} className="home-card-stat">
          {stat}
        </p>
      ))}
      {children}
      <Link to={action.to} className="home-card-action">
        {action.label}
      </Link>
    </section>
  );
}
