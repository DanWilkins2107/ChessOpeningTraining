import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './AccountRow.css';

type AccountRowProps = {
  children: ReactNode;
  to: string;
  danger?: boolean;
  'aria-label'?: string;
  'aria-describedby'?: string;
};

export function AccountRow({
  children,
  danger = false,
  to,
  'aria-label': label,
  'aria-describedby': describedBy,
}: AccountRowProps) {
  const className = danger ? 'account-row account-row-danger' : 'account-row';
  return (
    <Link
      className={className}
      to={to}
      aria-label={label}
      aria-describedby={describedBy}
    >
      {children}
    </Link>
  );
}
