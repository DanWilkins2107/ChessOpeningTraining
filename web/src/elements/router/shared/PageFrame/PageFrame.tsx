import type { ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ROOT_ROUTE_PATH } from '../../../../pages/router.constants';
import { Logo, logoUrl } from '../../../../shared/Logo/Logo';
import './PageFrame.css';

type PageFrameProps = {
  nav?: ReactNode;
  // Makes the app name reload the whole app, for when it has crashed.
  reloadDocument?: boolean;
  children: ReactNode;
};

export function PageFrame({ nav, reloadDocument, children }: PageFrameProps) {
  // Prototype: ?logo=<id> picks the concept.
  const logo = useSearchParams()[0].get('logo') ?? '41-heads-brown-sky-thin';
  return (
    <>
      <link rel="icon" type="image/svg+xml" href={logoUrl(logo)} />
      <header className="page-frame-header">
        <Link
          to={ROOT_ROUTE_PATH}
          reloadDocument={reloadDocument}
          className="page-frame-wordmark"
        >
          <Logo id={logo} size={28} />
          <span className="page-frame-name">Chess Opening Training</span>
        </Link>
        {nav}
      </header>
      <main className="page-frame-main">{children}</main>
    </>
  );
}
