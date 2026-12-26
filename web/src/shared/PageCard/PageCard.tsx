import type { ReactNode } from 'react';
import './PageCard.css';

type PageCardProps = {
  heading: string;
  wide?: boolean;
  danger?: boolean;
  children: ReactNode;
};

export function PageCard({
  heading,
  wide = false,
  danger = false,
  children,
}: PageCardProps) {
  return (
    <section className={wide ? 'page-card page-card-wide' : 'page-card'}>
      <h1
        className={
          danger
            ? 'page-card-heading page-card-heading-danger'
            : 'page-card-heading'
        }
      >
        {heading}
      </h1>
      {children}
    </section>
  );
}
