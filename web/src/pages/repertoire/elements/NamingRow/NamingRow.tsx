import type { FormEvent, ReactNode } from 'react';
import { ErrorMessage } from '../../../../shared/ErrorMessage/ErrorMessage';
import './NamingRow.css';

type NamingRowProps = {
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  error?: string;
  className?: string;
  children: ReactNode;
};

export function NamingRow({
  onSubmit,
  error,
  className,
  children,
}: NamingRowProps) {
  return (
    <form
      className={className ? `naming-row ${className}` : 'naming-row'}
      onSubmit={onSubmit}
    >
      <div className="naming-row-fields">{children}</div>
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </form>
  );
}
