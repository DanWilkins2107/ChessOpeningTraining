import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ROOT_ROUTE_PATH } from '../../../../pages/router.constants';
import logo from './logo.svg';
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
          className="page-frame-home-link"
        >
          <img className="page-frame-logo" src={logo} alt="" />
          <span className="page-frame-name">Chess Opening Training</span>
        </Link>
        {nav}
      </header>
      <main className="page-frame-main">{children}</main>
    </>
  );
}
