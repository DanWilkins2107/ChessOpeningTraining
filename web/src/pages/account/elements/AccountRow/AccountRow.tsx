import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './AccountRow.css';

type AccountRowProps = { children: ReactNode; danger?: boolean } & (
  | { to: string; 'aria-label'?: string; 'aria-describedby'?: string }
  | { onClick: () => void }
);

export function AccountRow({
  children,
  danger = false,
  ...action
}: AccountRowProps) {
  const className = danger ? 'account-row account-row-danger' : 'account-row';
  if ('to' in action) {
    return (
      <Link
        className={className}
        to={action.to}
        aria-label={action['aria-label']}
        aria-describedby={action['aria-describedby']}
      >
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={className} onClick={action.onClick}>
      {children}
    </button>
  );
}
