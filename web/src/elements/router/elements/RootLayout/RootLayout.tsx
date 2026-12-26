import { Link, Outlet } from 'react-router-dom';
import { HeaderNav } from './elements/HeaderNav/HeaderNav';
import './RootLayout.css';

export function RootLayout() {
  // Prototype only: ?crash=app shows the crash page.
  if (window.location.search === '?crash=app') throw new Error('Test crash');

  return (
    <>
      <header className="root-layout-header">
        <Link to="/" className="root-layout-wordmark">
          Chess Opening Training
        </Link>
        <HeaderNav />
      </header>
      <main className="root-layout-main">
        <Outlet />
      </main>
    </>
  );
}
