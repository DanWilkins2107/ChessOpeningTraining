import type { FormEvent, ReactNode } from 'react';
import { ErrorMessage } from '../../../../../../../../shared/ErrorMessage/ErrorMessage';
import './NamingRow.css';

type NamingRowProps = {
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  error?: string;
  children: ReactNode;
};

export function NamingRow({ onSubmit, error, children }: NamingRowProps) {
  return (
    <form className="naming-row" onSubmit={onSubmit}>
      <div className="naming-row-fields">{children}</div>
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </form>
  );
}
