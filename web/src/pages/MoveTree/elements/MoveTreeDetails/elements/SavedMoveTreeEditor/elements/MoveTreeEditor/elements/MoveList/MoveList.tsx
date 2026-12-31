import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { mapMovesToLineArray } from '../../../../../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import { currentLine } from '../../shared/currentLine/currentLine';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { goToLine } from '../../shared/goToLine/goToLine';
import { MoveListEntry } from './elements/MoveListEntry/MoveListEntry';
import { moveListItems } from './elements/moveListItems/moveListItems';
import { scrollPanelToMove } from './elements/scrollPanelToMove/scrollPanelToMove';
import { MoveListContext } from './shared/MoveListContext/MoveListContext';
import { itemKey } from './shared/itemKey/itemKey';
import { lineKey } from './shared/lineKey/lineKey';
import './MoveList.css';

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
  const canEditComments = onEditComment !== undefined;
  const [moveButtonsByLineKey] = useState(
    () => new Map<string, HTMLButtonElement>(),
  );

  // Entries call the latest handlers through this, so new ones don't redraw
  // the list.
  const handlers = useRef({ setState, onEditComment });
  useLayoutEffect(() => {
    handlers.current = { setState, onEditComment };
  }, [setState, onEditComment]);

  const context = useMemo(
    () => ({
      goTo: (line: string[]) =>
        handlers.current.setState((current) => goToLine(current, line)),
      editComment: (line: string[]) => handlers.current.onEditComment?.(line),
      canEditComments,
      registerMoveButton: (line: string[], button: HTMLButtonElement) => {
        moveButtonsByLineKey.set(lineKey(line), button);
        return () => {
          moveButtonsByLineKey.delete(lineKey(line));
        };
      },
    }),
    [moveButtonsByLineKey, canEditComments],
  );

  const currentKey = lineKey(currentLine(state));
  // Changes when moves do but not when a comment does, so typing one doesn't
  // scroll the panel.
  const movesKey = useMemo(
    () => mapMovesToLineArray(tree).map(lineKey).join(),
    [tree],
  );

  // Marks the current move without redrawing the list. Runs on edits too, as
  // they can give the move a new button.
  useLayoutEffect(() => {
    const button = moveButtonsByLineKey.get(currentKey);
    button?.setAttribute('aria-current', 'true');
    return () => button?.removeAttribute('aria-current');
  }, [moveButtonsByLineKey, currentKey, tree, startFen]);

  useEffect(() => {
    const button = moveButtonsByLineKey.get(currentKey);
    if (button) scrollPanelToMove(button);
  }, [moveButtonsByLineKey, currentKey, movesKey]);

  // Memoized so stepping, which leaves the tree alone, skips every entry.
  const entries = useMemo(
    () =>
      moveListItems(tree, startFen).map((item) => (
        <MoveListEntry key={itemKey(item)} item={item} />
      )),
    [tree, startFen],
  );

  return (
    <MoveListContext value={context}>
      <div className="move-list">{entries}</div>
    </MoveListContext>
  );
}
