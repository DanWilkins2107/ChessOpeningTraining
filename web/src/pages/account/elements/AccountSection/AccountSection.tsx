import type { ReactNode } from 'react';
import './AccountSection.css';

type AccountSectionProps = { heading?: string; children: ReactNode };

export function AccountSection({ heading, children }: AccountSectionProps) {
  return (
    <section className="account-section">
      {heading && <h2 className="account-section-heading">{heading}</h2>}
      <div className="account-group">{children}</div>
    </section>
  );
}
