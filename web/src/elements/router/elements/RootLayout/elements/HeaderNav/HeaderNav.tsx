import { Link, useMatches } from 'react-router-dom';
import { PROTECTED_ROUTE_HANDLE } from '../../../../shared/routes/routes.constants';
import { ACCOUNT_ROUTE_PATH } from '../../../../../../pages/account/router.constants';
import { REPERTOIRE_ROUTE_PATH } from '../../../../../../pages/repertoire/router.constants';
import { TRAIN_ROUTE_PATH } from '../../../../../../pages/train/router.constants';
import './HeaderNav.css';

export function HeaderNav() {
  const onProtectedPage = useMatches().some(
    ({ handle }) => handle === PROTECTED_ROUTE_HANDLE,
  );

  return (
    <nav className="header-nav">
      {onProtectedPage && (
        <>
          <Link to={REPERTOIRE_ROUTE_PATH} className="header-nav-link">
            Repertoire
          </Link>
          <Link to={TRAIN_ROUTE_PATH} className="header-nav-link">
            Training
          </Link>
          <Link to={ACCOUNT_ROUTE_PATH} className="header-nav-link">
            Account
          </Link>
        </>
      )}
    </nav>
  );
}
