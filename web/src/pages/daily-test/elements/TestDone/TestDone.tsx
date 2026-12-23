import { Link } from 'react-router-dom';
import { REPERTOIRE_ROUTE_PATH } from '../../../repertoire/router.constants';
import './TestDone.css';

export function TestDone() {
  return (
    <>
      <h2 className="test-done-heading">Test done</h2>
      <p className="test-done-text">Come back tomorrow for ten more lines.</p>
      <Link to={REPERTOIRE_ROUTE_PATH}>Back to repertoire</Link>
    </>
  );
}
