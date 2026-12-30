import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { mapMovesToLineArray } from '../../../../../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import { currentLine } from '../../shared/currentLine/currentLine';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { Moves } from './elements/Moves/Moves';
import { lineKey } from './shared/lineKey/lineKey';

type MoveListProps = {
  state: EditorState;
  setState: SetEditorState;
  startFen?: string | null;
  // Left out while editing is off.
  onEditComment?: (line: string[]) => void;
};

export function MoveList({
  state,
  setState,
  startFen,
  onEditComment,
}: MoveListProps) {
  const { tree } = state;
  const [buttons] = useState(() => new Map<string, HTMLButtonElement>());
  const actions = useRef({ setState, onEditComment });
  useLayoutEffect(() => {
    actions.current = { setState, onEditComment };
  }, [setState, onEditComment]);
  const currentKey = lineKey(currentLine(state));
  // Changes when moves do but not when a comment does, so typing one doesn't
  // scroll the page.
  const movesKey = useMemo(
    () => mapMovesToLineArray(tree).map(lineKey).join(),
    [tree],
  );

  // Selection belongs to the two affected buttons. An edit can also move
  // the selected move to a new row without changing its line.
  useLayoutEffect(() => {
    const button = buttons.get(currentKey);
    button?.setAttribute('aria-current', 'true');
    return () => button?.removeAttribute('aria-current');
  }, [buttons, currentKey, tree, startFen]);

  useEffect(() => {
    buttons.get(currentKey)?.scrollIntoView({ block: 'nearest' });
  }, [buttons, currentKey, movesKey]);

  return (
    <Moves
      source={tree}
      startFen={startFen}
      buttons={buttons}
      actions={actions}
      canEditComments={!!onEditComment}
    />
  );
}
