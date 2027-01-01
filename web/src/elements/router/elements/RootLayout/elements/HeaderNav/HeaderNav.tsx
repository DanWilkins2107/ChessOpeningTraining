import { Link, useLocation, useMatches } from 'react-router-dom';
import {
  LANDING_ROUTE_HANDLE,
  PROTECTED_ROUTE_HANDLE,
} from '../../../../shared/routes/routes.constants';
import { SIGN_IN_ROUTE_PATH } from '../../../../../../pages/(auth)/sign-in/router.constants';
import { ACCOUNT_ROUTE_PATH } from '../../../../../../pages/account/router.constants';
import { MOVE_TREES_ROUTE_PATH } from '../../../../../../pages/move-trees/router.constants';
import { TRAIN_ROUTE_PATH } from '../../../../../../pages/train/router.constants';
import { useUser } from '../../../../../../shared/useUser/useUser';
import { useFeedbackEntry } from '../../../../../../shared/useFeedbackEntry/useFeedbackEntry';
import { ProfileMenu } from './elements/ProfileMenu/ProfileMenu';
import './HeaderNav.css';

export function HeaderNav() {
  const user = useUser();
  const handles = useMatches().map(({ handle }) => handle);
  const onProtectedPage = handles.includes(PROTECTED_ROUTE_HANDLE);
  const onLandingPage = handles.includes(LANDING_ROUTE_HANDLE);

  // Training pages keep the plain link, so feedback stays off them.
  const onTraining = useLocation().pathname.startsWith(TRAIN_ROUTE_PATH);
  const withMenu = useFeedbackEntry() === 'menu' && !onTraining;

  return (
    <nav className="header-nav">
      {onLandingPage && user === null && (
        <Link to={SIGN_IN_ROUTE_PATH} className="header-nav-link">
          Sign in
        </Link>
      )}
      {onProtectedPage && (
        <>
          <Link to={MOVE_TREES_ROUTE_PATH} className="header-nav-link">
            Move trees
          </Link>
          <Link to={TRAIN_ROUTE_PATH} className="header-nav-link">
            Training
          </Link>
          {withMenu ? (
            <ProfileMenu />
          ) : (
            <Link to={ACCOUNT_ROUTE_PATH} className="header-nav-link">
              Account
            </Link>
          )}
        </>
      )}
    </nav>
  );
}
