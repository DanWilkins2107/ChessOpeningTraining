import { useMemo, useReducer, useState } from 'react';
import { MoveToolbar, moveName } from '../MoveToolbar/MoveToolbar';
import { NewTreeDialog } from '../NewTreeDialog/NewTreeDialog';
import { Board } from '../../../../elements/Board/Board';
import { MoveList } from '../MoveList/MoveList';
import { MoveNav } from '../MoveNav/MoveNav';
import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { editorReducer } from '../editorReducer/editorReducer';
import { linePosition } from '../linePosition/linePosition';
import './MoveTreeEditor.css';

type Side = 'white' | 'black';

type MoveTreeEditorProps = {
  name: string;
  side: Side;
  startLine?: string[];
  onOpenTree?: (name: string, side: Side, line: string[]) => void;
};

const lineTree = (line: string[]): MoveNode[] =>
  line.reduceRight<MoveNode[]>((children, san) => [{ san, children }], []);

// Prototype: opens the "new" tree in place, since nothing is saved.
export function ProtoEditor() {
  const [open, setOpen] = useState<{
    name: string;
    side: Side;
    line: string[];
  }>({ name: 'Italian Game', side: 'white', line: [] });
  return (
    <MoveTreeEditor
      key={open.name}
      name={open.name}
      side={open.side}
      startLine={open.line}
      onOpenTree={(name, side, line) => setOpen({ name, side, line })}
    />
  );
}

export function MoveTreeEditor({
  name,
  side,
  startLine = [],
  onOpenTree,
}: MoveTreeEditorProps) {
  const [state, dispatch] = useReducer(editorReducer, {
    tree: lineTree(startLine),
    path: startLine,
    ply: startLine.length,
  });
  const line = useMemo(
    () => state.path.slice(0, state.ply),
    [state.path, state.ply],
  );
  const position = useMemo(() => linePosition(line), [line]);
  const [newTree, setNewTree] = useState(false);

  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <div className="move-tree-editor-board">
          <h1 className="move-tree-editor-title">{name}</h1>
          <Board
            position={position}
            orientation={side}
            animatePieces
            showMoveHints
            onMove={(move) => dispatch({ type: 'play', move })}
          />
          <MoveNav
            canBack={state.ply > 0}
            canForward={editorReducer(state, { type: 'forward' }) !== state}
            onToStart={() => dispatch({ type: 'toStart' })}
            onBack={() => dispatch({ type: 'back' })}
            onForward={() => dispatch({ type: 'forward' })}
            onToEnd={() => dispatch({ type: 'toEnd' })}
          />
        </div>
      }
    >
      <MoveTreePanel
        moves={
          state.tree.length > 0 ? (
            <div className="move-tree-editor-moves">
              <MoveToolbar
                line={line}
                tree={state.tree}
                notice={null}
                onMainLine={() => dispatch({ type: 'mainLine' })}
                onPromote={() => dispatch({ type: 'promote' })}
                onNewTree={() => setNewTree(true)}
                onDelete={() => dispatch({ type: 'delete' })}
              />
              {newTree && (
                <NewTreeDialog
                  treeName={name}
                  side={side}
                  moveLabel={moveName(line)}
                  onCancel={() => setNewTree(false)}
                  onOpen={(newName, newSide) => {
                    setNewTree(false);
                    onOpenTree?.(newName, newSide, line);
                  }}
                />
              )}
              <MoveList
                tree={state.tree}
                current={line}
                onJump={(to) => {
                  dispatch({ type: 'jump', line: to });
                }}
              />
            </div>
          ) : undefined
        }
      />
    </MoveTreeLayout>
  );
}
