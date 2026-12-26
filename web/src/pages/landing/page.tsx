import { Navigate } from 'react-router-dom';
import { useUser } from '../../shared/useUser/useUser';
import { REPERTOIRE_ROUTE_PATH } from '../repertoire/router.constants';
import { Directions } from './elements/Directions';

export function Landing() {
  const user = useUser();
  if (user === undefined) return null;
  if (user) return <Navigate to={REPERTOIRE_ROUTE_PATH} replace />;
  return <Directions />;
}
