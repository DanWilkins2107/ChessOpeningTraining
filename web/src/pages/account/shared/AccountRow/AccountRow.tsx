import type { ReactElement } from 'react';
import './AccountRow.css';

type AccountRowProps = { danger?: boolean; children: ReactElement };

export function AccountRow({ danger = false, children }: AccountRowProps) {
  return (
    <div className={danger ? 'account-row account-row-danger' : 'account-row'}>
      {children}
    </div>
  );
}
