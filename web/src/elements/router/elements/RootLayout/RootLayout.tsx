import { Link, Outlet, useSearchParams } from 'react-router-dom';
import { HeaderNav } from './elements/HeaderNav/HeaderNav';
import { Logo } from '../../../../shared/Logo/Logo';
import './RootLayout.css';

export function RootLayout() {
  // Prototype: ?logo=<id> picks the concept.
  const logo = useSearchParams()[0].get('logo') ?? 'tree';
  return (
    <>
      <header className="root-layout-header">
        <Link to="/" className="root-layout-wordmark">
          <Logo id={logo} size={28} />
          <span className="root-layout-name">Chess Opening Training</span>
        </Link>
        <HeaderNav />
      </header>
      <main className="root-layout-main">
        <Outlet />
      </main>
    </>
  );
}
