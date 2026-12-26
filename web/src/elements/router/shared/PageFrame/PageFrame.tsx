import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ROOT_ROUTE_PATH } from '../../../../pages/router.constants';
import './PageFrame.css';

type PageFrameProps = {
  nav?: ReactNode;
  // Makes the app name reload the whole app, for when it has crashed.
  reloadDocument?: boolean;
  children: ReactNode;
};

export function PageFrame({ nav, reloadDocument, children }: PageFrameProps) {
  return (
    <>
      <header className="page-frame-header">
        <Link
          to={ROOT_ROUTE_PATH}
          reloadDocument={reloadDocument}
          className="page-frame-wordmark"
        >
          Chess Opening Training
        </Link>
        {nav}
      </header>
      <main className="page-frame-main">{children}</main>
    </>
  );
}
