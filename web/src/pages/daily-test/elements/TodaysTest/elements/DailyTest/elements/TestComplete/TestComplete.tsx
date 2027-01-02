import { useRef } from 'react';
import {
  NavigationType,
  useNavigate,
  useNavigationType,
} from 'react-router-dom';
import { Button } from '../../../../../../../../shared/Button/Button';
import { KingTile } from '../../../../../../../../shared/KingTile/KingTile';
import { Side } from '../../../../../../../../shared/Side/Side';
import { useOpenDialogOnMount } from '../../../../../../../../shared/useOpenDialogOnMount/useOpenDialogOnMount';
import { MOVE_TREES_ROUTE_PATH } from '../../../../../../../move-trees/router.constants';
import './TestComplete.css';

export function TestComplete() {
  const dialog = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const arrivedBy = useNavigationType();

  useOpenDialogOnMount(dialog);

  const exit = () =>
    // Only a link within the app is sure to have a page of ours to go back to.
    arrivedBy === NavigationType.Push
      ? navigate(-1)
      : navigate(MOVE_TREES_ROUTE_PATH);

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
        <KingTile side={Side.White} />
        <h2 id="test-complete-heading">Test complete</h2>
        <p id="test-complete-detail" className="test-complete-detail">
          Come back tomorrow for a new test
        </p>
        <Button disabled={false} onClick={() => void exit()}>
          Exit Daily Test
        </Button>
        {/* TODO c9404aac 2027-02-25: enable once there is a results screen to open. */}
        <Button variant="secondary" disabled>
          View Results
        </Button>
      </div>
    </dialog>
  );
}
