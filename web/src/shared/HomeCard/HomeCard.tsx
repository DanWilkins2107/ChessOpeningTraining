import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  HomeCardFrame,
  type HomeCardFrameProps,
} from '../HomeCardFrame/HomeCardFrame';
import knight from '../pieces/bN.svg';
import rook from '../pieces/bR.svg';
import { Skeleton } from '../Skeleton/Skeleton';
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
  // null: a stat still loading.
  stats: (string | null)[];
  // null: still loading.
  action: Action | null;
  secondaryAction?: Action;
  // Clicking anywhere on the card opens the action.
  linkCoversCard?: boolean;
  children?: ReactNode;
};

export function HomeCard({
  tone,
  piece,
  heading,
  stats,
  action,
  secondaryAction,
  linkCoversCard = false,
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
          {stat ?? (
            <Skeleton tone="onColour" className="home-card-stat-loading" />
          )}
        </p>
      ))}
      {children}
      <div
        className={
          linkCoversCard
            ? 'home-card-actions home-card-actions-cover'
            : 'home-card-actions'
        }
      >
        {action ? (
          <Link to={action.to} className="home-card-action">
            {action.label}
          </Link>
        ) : (
          <Skeleton tone="onColour" className="home-card-action-loading" />
        )}
        {secondaryAction && (
          <Link to={secondaryAction.to} className="home-card-secondary-action">
            {secondaryAction.label}
          </Link>
        )}
      </div>
    </HomeCardFrame>
  );
}
