import { memo, type RefObject } from 'react';
import type { EditorState } from '../../../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../../../shared/SetEditorState/SetEditorState';
import { goToLine } from '../../../../shared/goToLine/goToLine';
import { moveListItems } from './elements/moveListItems/moveListItems';
import { lineKey } from '../../shared/lineKey/lineKey';
import './Moves.css';

type MoveListItem = ReturnType<typeof moveListItems>[number];
type MoveRow = Extract<MoveListItem, { kind: 'row' }>;
type InlineToken = Extract<MoveListItem, { kind: 'inline' }>['tokens'][number];
type ListedMove = NonNullable<MoveRow['white']>;

type Variation = Extract<MoveListItem, { kind: 'rows' | 'inline' }>;

const PUNCTUATION = { openBracket: '(', closeBracket: ')' };
const PAREN_CLASS = {
  openBracket: 'move-list-paren move-list-paren-open',
  closeBracket: 'move-list-paren move-list-paren-close',
};

type MovesProps = {
  source: EditorState['tree'] | Variation;
  startFen?: string | null;
  buttons: Map<string, HTMLButtonElement>;
  actions: RefObject<{
    setState: SetEditorState;
    onEditComment?: (line: string[]) => void;
  }>;
  canEditComments: boolean;
};

export const Moves = memo(function MoveBranch({
  source,
  startFen,
  buttons,
  actions,
  canEditComments,
}: MovesProps) {
  const moveButton = ({ san, line, label }: ListedMove) => {
    const key = lineKey(line);
    return (
      <button
        type="button"
        ref={(button: HTMLButtonElement) => {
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
      aria-disabled={canEditComments ? undefined : true}
      onClick={() => actions.current.onEditComment?.(line)}
    >
      {comment}
    </button>
  );

  const row = (entry: MoveRow) => (
    <div
      key={'row:' + lineKey((entry.white ?? entry.black).line)}
      className="move-list-row"
    >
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
      return (
        <div key={'comment:' + lineKey(entry.move.line)}>
          {commentButton(entry.move)}
        </div>
      );
    return (
      <Moves
        key={lineKey(entry.line)}
        source={entry}
        buttons={buttons}
        actions={actions}
        canEditComments={canEditComments}
      />
    );
  };

  if (Array.isArray(source))
    return (
      <div className="move-list">
        {moveListItems(source, startFen).map(item)}
      </div>
    );
  if (source.kind === 'rows')
    return <div className="move-list-variation">{source.items.map(item)}</div>;
  return (
    <div className="move-list-variation move-list-inline">
      {source.tokens.map(token)}
    </div>
  );
}, areMovesPropsEqual);

function areMovesPropsEqual(previous: MovesProps, next: MovesProps) {
  if (
    previous.canEditComments !== next.canEditComments ||
    previous.startFen !== next.startFen ||
    previous.buttons !== next.buttons ||
    previous.actions !== next.actions
  )
    return false;
  return sameSource(previous.source, next.source);
}

function sameSource(a: MovesProps['source'], b: MovesProps['source']) {
  if (Array.isArray(a) || Array.isArray(b)) return a === b;
  // The React key identifies the line. Edits copy only its changed ancestors.
  return a.node === b.node && a.ply === b.ply && a.depth === b.depth;
}
