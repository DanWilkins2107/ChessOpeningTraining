import {
  memo,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from 'react';
import { mapMovesToLineArray } from '../../../../../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import { currentLine } from '../../shared/currentLine/currentLine';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { goToLine } from '../../shared/goToLine/goToLine';
import { moveListItems } from './elements/moveListItems/moveListItems';
import './MoveList.css';

type MoveListProps = {
  state: EditorState;
  setState: SetEditorState;
  startFen?: string | null;
  // Left out while editing is off.
  onEditComment?: (line: string[]) => void;
};

type MoveListItem = ReturnType<typeof moveListItems>[number];
type MoveRow = Extract<MoveListItem, { kind: 'row' }>;
type InlineToken = Extract<MoveListItem, { kind: 'inline' }>['tokens'][number];
type ListedMove = NonNullable<MoveRow['white']>;

const lineKey = (line: string[]) => JSON.stringify(line);

const firstMoveOf = (item: MoveListItem): ListedMove => {
  if (item.kind === 'row') return item.white ?? item.black;
  if (item.kind === 'comment') return item.move;
  if (item.kind === 'rows') return firstMoveOf(item.items[0]);
  return item.tokens.flatMap((token) =>
    token.kind === 'move' ? [token.move] : [],
  )[0];
};

const itemKey = (item: MoveListItem) =>
  `${item.kind}:${lineKey(firstMoveOf(item).line)}`;

const PUNCTUATION = { openBracket: '(', closeBracket: ')' };
const PAREN_CLASS = {
  openBracket: 'move-list-paren move-list-paren-open',
  closeBracket: 'move-list-paren move-list-paren-close',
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
      tree={tree}
      startFen={startFen}
      buttons={buttons}
      actions={actions}
      editable={!!onEditComment}
    />
  );
}

type MovesProps = {
  tree: EditorState['tree'];
  startFen?: string | null;
  buttons: Map<string, HTMLButtonElement>;
  actions: RefObject<Pick<MoveListProps, 'setState' | 'onEditComment'>>;
  editable: boolean;
};

const Moves = memo(function Moves({
  tree,
  startFen,
  buttons,
  actions,
  editable,
}: MovesProps) {
  const moveButton = ({ san, line, label }: ListedMove) => {
    const key = lineKey(line);
    return (
      <button
        type="button"
        ref={(button) => {
          if (!button) return;
          buttons.set(key, button);
          return () => {
            buttons.delete(key);
          };
        }}
        className="move-list-move"
        aria-label={label}
        onClick={() =>
          actions.current.setState((current) => goToLine(current, line))
        }
      >
        {san}
      </button>
    );
  };

  const commentButton = ({ line, label, comment }: ListedMove) => (
    <button
      type="button"
      className="move-list-comment"
      aria-label={`Edit comment on ${label}: ${comment}`}
      aria-disabled={editable ? undefined : true}
      onClick={() => actions.current.onEditComment?.(line)}
    >
      {comment}
    </button>
  );

  const row = (entry: MoveRow) => (
    <div key={itemKey(entry)} className="move-list-row">
      <span className="move-list-number">{entry.number}.</span>
      {entry.white ? (
        moveButton(entry.white)
      ) : (
        <span className="move-list-gap">…</span>
      )}
      {entry.black && moveButton(entry.black)}
    </div>
  );

  const token = (part: InlineToken, index: number) => {
    if (part.kind === 'move')
      return <span key={index}>{moveButton(part.move)}</span>;
    if (part.kind === 'comment')
      return <span key={index}>{commentButton(part.move)}</span>;
    if (part.kind === 'number')
      return (
        <span key={index} className="move-list-number">
          {part.text}
        </span>
      );
    return (
      <span key={index} className={PAREN_CLASS[part.kind]}>
        {PUNCTUATION[part.kind]}
      </span>
    );
  };

  const item = (entry: MoveListItem) => {
    if (entry.kind === 'row') return row(entry);
    if (entry.kind === 'comment')
      return <div key={itemKey(entry)}>{commentButton(entry.move)}</div>;
    return (
      <div
        key={itemKey(entry)}
        className={
          entry.kind === 'rows'
            ? 'move-list-variation'
            : 'move-list-variation move-list-inline'
        }
      >
        {entry.kind === 'rows'
          ? entry.items.map(item)
          : entry.tokens.map(token)}
      </div>
    );
  };

  return (
    <div className="move-list">{moveListItems(tree, startFen).map(item)}</div>
  );
});
