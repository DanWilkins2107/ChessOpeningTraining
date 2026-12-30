import type { ComponentType, ReactNode } from 'react';
import { CloudIcon } from './elements/CloudIcon/CloudIcon';
import { SaveFailedActions } from './elements/SaveFailedActions/SaveFailedActions';
import './SaveLockCard.css';
type SaveLockCardProps =
  | {
      latest: 'changes' | 'answers';
      busy: boolean;
      onRetry: () => void;
      onRevert?: () => void;
    }
  | {
      conflictIcon: ComponentType<{ className: string }>;
      heading: string;
      message: string;
      children: ReactNode;
    };

export function SaveLockCard(props: SaveLockCardProps) {
  const conflict = 'conflictIcon' in props;
  const Icon = conflict ? props.conflictIcon : CloudIcon;
  const heading = conflict ? props.heading : "Can't save right now";
  const message = conflict
    ? props.message
    : `You may be offline. Your latest ${props.latest} are still here, so keep this page open and try again.`;
  return (
    <div className="save-lock">
      <div className="save-lock-card" role="alert">
        <span className="save-lock-badge">
          <Icon className="save-lock-icon" />
        </span>
        <h2 className="save-lock-heading">{heading}</h2>
        <p className="save-lock-message">{message}</p>
        <div className="save-lock-actions">
          {conflict ? (
            props.children
          ) : (
            <SaveFailedActions
              busy={props.busy}
              onRetry={props.onRetry}
              onRevert={props.onRevert}
            />
          )}
        </div>
      </div>
    </div>
  );
}
