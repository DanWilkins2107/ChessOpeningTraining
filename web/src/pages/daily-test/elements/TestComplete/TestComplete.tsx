import { useEffect, useRef } from 'react';
import {
  NavigationType,
  useNavigate,
  useNavigationType,
} from 'react-router-dom';
import { Button } from '../../../../shared/Button/Button';
import whiteKing from '../../../../shared/pieces/wK.svg';
import { REPERTOIRE_ROUTE_PATH } from '../../../repertoire/router.constants';
import './TestComplete.css';

export function TestComplete() {
  const dialog = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const arrivedBy = useNavigationType();

  useEffect(() => dialog.current?.showModal(), []);

  const exit = () =>
    // Only a link within the app is sure to have a page of ours to go back to.
    arrivedBy === NavigationType.Push
      ? navigate(-1)
      : navigate(REPERTOIRE_ROUTE_PATH);

  return (
    <dialog
      ref={dialog}
      className="test-complete"
      aria-labelledby="test-complete-heading"
      aria-describedby="test-complete-detail"
      // Escape. Closing the dialog alone would leave a dead board.
      onCancel={(event) => {
        event.preventDefault();
        void exit();
      }}
    >
      <div className="test-complete-content">
        <span className="test-complete-king">
          <img src={whiteKing} alt="" />
        </span>
        <h2 id="test-complete-heading">Test complete</h2>
        <p id="test-complete-detail" className="test-complete-detail">
          Come back tomorrow for a new test
        </p>
        <Button disabled={false} onClick={() => void exit()}>
          Exit Daily Test
        </Button>
        {/* Disabled until there is a results screen to open. */}
        <Button variant="secondary" disabled>
          View Results
        </Button>
      </div>
    </dialog>
  );
}
