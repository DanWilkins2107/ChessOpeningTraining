import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Board } from '../../elements/Board/Board';
import { Button } from '../Button/Button';
import { linePosition } from '../linePosition/linePosition';
import { PlayLayout } from '../PlayLayout/PlayLayout';
import { Side } from '../Side/Side';
import { useBoardSettings } from '../useBoardSettings/useBoardSettings';
import { MOVE_TREES_ROUTE_PATH } from '../../pages/move-trees/router.constants';
import './EmptyPlay.css';

const START_POSITION = linePosition([]);

type EmptyPlayProps = { progress: ReactNode; heading: string; detail: string };

export function EmptyPlay({ progress, heading, detail }: EmptyPlayProps) {
  const navigate = useNavigate();
  const { animatePieces, showMoveHints } = useBoardSettings();
  return (
    <PlayLayout
      progress={progress}
      board={
        <Board
          position={START_POSITION}
          orientation={Side.White}
          animatePieces={animatePieces}
          showMoveHints={showMoveHints}
        />
      }
      prompt={
        <div className="empty-play">
          <h2>{heading}</h2>
          <p className="empty-play-detail">{detail}</p>
          <Button
            disabled={false}
            onClick={() => void navigate(MOVE_TREES_ROUTE_PATH)}
          >
            Go to your move trees
          </Button>
        </div>
      }
    />
  );
}
