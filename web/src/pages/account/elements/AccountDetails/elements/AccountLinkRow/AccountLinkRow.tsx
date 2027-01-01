import { useId } from 'react';
import { Link } from 'react-router-dom';
import { AccountRow } from '../../../../shared/AccountRow/AccountRow';
import './AccountLinkRow.css';

type AccountLinkRowProps = {
  to: string;
  label: string;
  action: string;
  value?: string;
};

export function AccountLinkRow({
  to,
  label,
  action,
  value,
}: AccountLinkRowProps) {
  const valueId = useId();
  return (
    <AccountRow>
      <Link
        to={to}
        aria-label={action}
        aria-describedby={value === undefined ? undefined : valueId}
      >
        <span>{label}</span>
        {value !== undefined && (
          <span id={valueId} className="account-link-row-value">
            {value}
          </span>
        )}
        <span className="account-link-row-chevron" aria-hidden>
          ›
        </span>
      </Link>
    </AccountRow>
  );
}
