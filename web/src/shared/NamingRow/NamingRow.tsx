import type { FormEvent, ReactNode } from 'react';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';
import './NamingRow.css';

type NamingRowProps = {
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  error?: string;
  // Keeps the fields close together on one line.
  compact?: boolean;
  // Drops the tinted background and its padding.
  plain?: boolean;
  children: ReactNode;
};

export function NamingRow({
  onSubmit,
  error,
  compact = false,
  plain = false,
  children,
}: NamingRowProps) {
  const className = [
    'naming-row',
    compact && 'naming-row-compact',
    plain && 'naming-row-plain',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <form className={className} onSubmit={onSubmit}>
      <div className="naming-row-fields">{children}</div>
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </form>
  );
}
