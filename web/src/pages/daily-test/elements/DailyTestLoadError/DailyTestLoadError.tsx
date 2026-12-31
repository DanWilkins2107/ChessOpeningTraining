import { Board } from '../../../../elements/Board/Board';
import { Button } from '../../../../shared/Button/Button';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import { PlayMessage } from '../../../../shared/PlayMessage/PlayMessage';
import { PlayProgress } from '../../../../shared/PlayProgress/PlayProgress';
import { Side } from '../../../../shared/Side/Side';

const START_POSITION = linePosition([]);

export function DailyTestLoadError() {
  return (
    <PlayLayout
      progress={
        <PlayProgress tone="ink" heading="Daily test" count="Unavailable" />
      }
      board={
        // Fixed settings, as the player's own may be what failed to load.
        <Board
          position={START_POSITION}
          orientation={Side.White}
          animatePieces={false}
          showMoveHints={false}
        />
      }
      prompt={
        <PlayMessage
          role="alert"
          heading="Couldn't load your test"
          detail="You may be offline. Check your connection, then try again."
        >
          <Button disabled={false} onClick={() => window.location.reload()}>
            Try again
          </Button>
        </PlayMessage>
      }
    />
  );
}
