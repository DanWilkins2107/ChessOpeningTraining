import {
  memo,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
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

const sameLine = (line: string[], other?: string[]) =>
  line.length === other?.length && line.every((san, i) => other[i] === san);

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
  const currentMove = useRef<HTMLButtonElement>(null);
  const current = currentLine(state);
  const currentKey = lineKey(current);
  // Changes when moves do but not when a comment does, so typing one doesn't
  // scroll the page.
  const movesKey = useMemo(
    () => mapMovesToLineArray(tree).map(lineKey).join(),
    [tree],
  );
  const items = useMemo(() => moveListItems(tree, startFen), [tree, startFen]);

  // The editor supplies new handlers on each render. Keep clicks on cached
  // branches connected to the latest committed editor state.
  const handlers = useRef({ setState, onEditComment });
  useLayoutEffect(() => {
    handlers.current = { setState, onEditComment };
  }, [setState, onEditComment]);
  const editable = !!onEditComment;
  const actions = useMemo(
    () => ({
      currentMove,
      select: (line: string[]) =>
        handlers.current.setState((current) => goToLine(current, line)),
      edit: editable
        ? (line: string[]) => handlers.current.onEditComment?.(line)
        : undefined,
    }),
    [editable],
  );

  useEffect(() => {
    currentMove.current?.scrollIntoView({ block: 'nearest' });
  }, [currentKey, movesKey]);

  return (
    <div className="move-list">
      <Items
        items={items}
        actions={actions}
        current={current}
        startFen={startFen}
      />
    </div>
  );
}

type Actions = {
  currentMove: RefObject<HTMLButtonElement | null>;
  select: (line: string[]) => void;
  edit?: (line: string[]) => void;
};

const MoveButton = memo(
  function MoveButton({
    move,
    isCurrent,
    actions,
  }: {
    move: ListedMove;
    isCurrent: boolean;
    actions: Actions;
  }) {
    return (
      <button
        type="button"
        ref={isCurrent ? actions.currentMove : undefined}
        className="move-list-move"
        aria-label={move.label}
        aria-current={isCurrent ? 'true' : undefined}
        onClick={() => actions.select(move.line)}
      >
        {move.san}
      </button>
    );
  },
  (a, b) =>
    a.actions === b.actions &&
    a.isCurrent === b.isCurrent &&
    a.move.label === b.move.label &&
    sameLine(a.move.line, b.move.line),
);

type ListContext = {
  actions: Actions;
  current?: string[];
  startFen?: string | null;
};

function Items({
  items,
  actions,
  current,
  startFen,
}: ListContext & { items: MoveListItem[] }) {
  const moveButton = (move: ListedMove) => (
    <MoveButton
      move={move}
      actions={actions}
      isCurrent={sameLine(move.line, current)}
    />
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

  const item = (entry: MoveListItem) => {
    if (entry.kind === 'row') return row(entry);
    if (entry.kind === 'comment')
      return (
        <div key={itemKey(entry)}>
          <CommentButton move={entry.move} actions={actions} />
        </div>
      );
    const line = firstMoveOf(entry).line;
    const containsCurrent =
      current !== undefined && line.every((san, i) => current[i] === san);
    return (
      <Variation
        key={itemKey(entry)}
        entry={entry}
        actions={actions}
        startFen={startFen}
        current={containsCurrent ? current : undefined}
      />
    );
  };

  return <>{items.map(item)}</>;
}

type VariationProps = ListContext & {
  entry: Extract<MoveListItem, { kind: 'rows' | 'inline' }>;
};

// The key identifies the full line. Editing a comment preserves the node
// references of all branches outside that line.
const Variation = memo(
  function Variation({ entry, actions, current, startFen }: VariationProps) {
    if (entry.kind === 'rows')
      return (
        <div className="move-list-variation">
          <Items
            items={entry.items}
            actions={actions}
            current={current}
            startFen={startFen}
          />
        </div>
      );
    const token = (part: InlineToken, index: number) => {
      if (part.kind === 'move')
        return (
          <span key={index}>
            <MoveButton
              move={part.move}
              actions={actions}
              isCurrent={sameLine(part.move.line, current)}
            />
          </span>
        );
      if (part.kind === 'comment')
        return (
          <span key={index}>
            <CommentButton move={part.move} actions={actions} />
          </span>
        );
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

    return (
      <div className="move-list-variation move-list-inline">
        {entry.tokens.map(token)}
      </div>
    );
  },
  (a, b) =>
    a.entry.node === b.entry.node &&
    a.current === b.current &&
    a.startFen === b.startFen &&
    a.actions === b.actions,
);

const CommentButton = memo(function CommentButton({
  move: { line, label, comment },
  actions,
}: {
  move: ListedMove;
  actions: Actions;
}) {
  return (
    <button
      type="button"
      className="move-list-comment"
      aria-label={`Edit comment on ${label}: ${comment}`}
      aria-disabled={actions.edit ? undefined : true}
      onClick={() => actions.edit?.(line)}
    >
      {comment}
    </button>
  );
});
