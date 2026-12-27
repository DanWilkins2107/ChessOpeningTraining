import { Link } from 'react-router-dom';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';

export function Done() {
  return (
    <>
      <h1>Great job!</h1>
      <Link to={SIGN_UP_ROUTE_PATH}>Sign up free</Link>
    </>
  );
}
