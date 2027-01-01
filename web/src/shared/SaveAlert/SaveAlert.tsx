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
    <div className="save-alert">
      <div className="save-alert-card" role="alert">
        <span className="save-alert-badge">
          <Icon className="save-alert-icon" />
        </span>
        <h2 className="save-alert-heading">{heading}</h2>
        <p className="save-alert-message">{message}</p>
        <div className="save-alert-actions">{children}</div>
      </div>
    </div>
  );
}
