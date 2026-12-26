import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  HomeCardFrame,
  type HomeCardFrameProps,
} from '../HomeCardFrame/HomeCardFrame';
import './HomeCard.css';

type Action = { to: string; label: string };

type HomeCardProps = {
  tone: HomeCardFrameProps['tone'];
  piece: string;
  heading: string;
  stats: string[];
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
  return (
    <HomeCardFrame
      tone={tone}
      heading={heading}
      watermark={<img src={piece} alt="" className="home-card-piece" />}
    >
      {stats.map((stat) => (
        <p key={stat} className="home-card-stat">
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
