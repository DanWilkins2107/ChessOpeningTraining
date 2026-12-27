import { Link } from 'react-router-dom';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';

// TODO f90c76e9 2027-02-25: replace this bare step with the real sign-up prompt.
export function Done() {
  return (
    <>
      <h1>Great job!</h1>
      <Link to={SIGN_UP_ROUTE_PATH}>Sign up free</Link>
    </>
  );
}
