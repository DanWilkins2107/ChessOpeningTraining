import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Side } from '../../../../shared/Side/Side';
import { REPERTOIRE_ROUTE_PATH } from '../../../repertoire/router.constants';
import { PromptTitle } from '../../shared/PromptTitle/PromptTitle';
import './TestDone.css';

export function TestDone() {
  const heading = useRef<HTMLHeadingElement>(null);

  // The board and button that held focus are now inert or gone. Moving it here
  // also has screen readers announce the end.
  useEffect(() => heading.current?.focus(), []);

  return (
    <>
      <PromptTitle
        side={Side.White}
        heading="Test done"
        detail="Come back tomorrow for ten more lines."
        headingRef={heading}
      />
      <Link to={REPERTOIRE_ROUTE_PATH} className="test-done-link">
        Back to repertoire
      </Link>
    </>
  );
}
