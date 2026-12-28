import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  HomeCardFrame,
  type HomeCardFrameProps,
} from '../HomeCardFrame/HomeCardFrame';
import knight from '../pieces/bN.svg';
import rook from '../pieces/bR.svg';
import './HomeCard.css';

const PIECES = {
  knight: { src: knight, className: 'home-card-piece home-card-knight' },
  rook: { src: rook, className: 'home-card-piece home-card-rook' },
};

type Action = { to: string; label: string };

type HomeCardProps = {
  tone: HomeCardFrameProps['tone'];
  piece: keyof typeof PIECES;
  heading: string;
  stats: ReactNode[];
  action: Action;
  secondaryAction?: Action;
  children?: ReactNode;
};

export function HomeCard({
  tone,
  piece,
  heading,
  stats,
  action,
  secondaryAction,
  children,
}: HomeCardProps) {
  const { src, className } = PIECES[piece];
  return (
    <HomeCardFrame
      tone={tone}
      heading={heading}
      watermark={<img src={src} alt="" className={className} />}
    >
      {stats.map((stat, i) => (
        <p key={i} className="home-card-stat">
          {stat}
        </p>
      ))}
      {children}
      <div className="home-card-actions">
        <Link to={action.to} className="home-card-action">
          {action.label}
        </Link>
        {secondaryAction && (
          <Link to={secondaryAction.to} className="home-card-secondary-action">
            {secondaryAction.label}
          </Link>
        )}
      </div>
    </HomeCardFrame>
  );
}
