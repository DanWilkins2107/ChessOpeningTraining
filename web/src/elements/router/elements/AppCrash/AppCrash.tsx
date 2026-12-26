import { ROOT_ROUTE_PATH } from '../../../../pages/router.constants';
import { CrashPage } from '../CrashPage/CrashPage';
import '../RootLayout/RootLayout.css';

// For when the header itself crashed, so it uses nothing from RootLayout but
// its look.
export function AppCrash() {
  return (
    <>
      <header className="root-layout-header">
        <a href={ROOT_ROUTE_PATH} className="root-layout-wordmark">
          Chess Opening Training
        </a>
      </header>
      <main className="root-layout-main">
        <CrashPage />
      </main>
    </>
  );
}
