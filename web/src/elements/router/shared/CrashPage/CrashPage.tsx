import { ROOT_ROUTE_PATH } from '../../../../pages/router.constants';
import { Button } from '../../../../shared/Button/Button';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import './CrashPage.css';

export function CrashPage() {
  return (
    <section className="crash-page">
      <div className="crash-page-board" aria-hidden="true">
        <img className="crash-page-king" src={PIECES.K.image} alt="" />
      </div>
      <div role="alert">
        <h1 className="crash-page-heading">Something went wrong</h1>
        <p className="crash-page-message">
          This page stopped working. Reloading usually fixes it.
        </p>
      </div>
      <div className="crash-page-actions">
        <Button disabled={false} onClick={() => window.location.reload()}>
          Reload page
        </Button>
        {/* A plain link, so the app starts afresh. */}
        <a href={ROOT_ROUTE_PATH}>Go to Home</a>
      </div>
    </section>
  );
}
