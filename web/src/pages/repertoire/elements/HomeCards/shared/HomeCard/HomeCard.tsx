import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  HomeCardFrame,
  type HomeCardFrameProps,
} from '../HomeCardFrame/HomeCardFrame';
import './HomeCard.css';

type HomeCardProps = {
  tone: HomeCardFrameProps['tone'];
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
      <Link to={action.to} className="home-card-action">
        {action.label}
      </Link>
    </HomeCardFrame>
  );
}
