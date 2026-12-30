import type { ComponentType, ReactNode } from 'react';
import './SaveAlert.css';

type SaveAlertProps = {
  Icon: ComponentType<{ className: string }>;
  heading: string;
  message: string;
  children: ReactNode;
};

export function SaveAlert({
  Icon,
  heading,
  message,
  children,
}: SaveAlertProps) {
  return (
    <div className="save-lock">
      <div className="save-lock-card" role="alert">
        <span className="save-lock-badge">
          <Icon className="save-lock-icon" />
        </span>
        <h2 className="save-lock-heading">{heading}</h2>
        <p className="save-lock-message">{message}</p>
        <div className="save-lock-actions">{children}</div>
      </div>
    </div>
  );
}
