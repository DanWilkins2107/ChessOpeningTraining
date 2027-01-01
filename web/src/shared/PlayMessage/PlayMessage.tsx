import type { ReactNode } from 'react';
import './PlayMessage.css';

type PlayMessageProps = {
  role?: 'alert';
  heading: string;
  detail: string;
  children: ReactNode;
};

/** Fills a play screen's prompt when there is nothing to play. */
export function PlayMessage({
  role,
  heading,
  detail,
  children,
}: PlayMessageProps) {
  return (
    <div className="play-message" role={role}>
      <h2>{heading}</h2>
      <p className="play-message-detail">{detail}</p>
      {children}
    </div>
  );
}
