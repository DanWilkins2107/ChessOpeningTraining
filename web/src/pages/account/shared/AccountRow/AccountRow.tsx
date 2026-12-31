import type { ReactElement } from 'react';
import './AccountRow.css';

// The link or button inside fills the row, so all of it can be pressed.
type AccountRowProps = { danger?: boolean; children: ReactElement };

export function AccountRow({ danger = false, children }: AccountRowProps) {
  return (
    <div className={danger ? 'account-row account-row-danger' : 'account-row'}>
      {children}
    </div>
  );
}
