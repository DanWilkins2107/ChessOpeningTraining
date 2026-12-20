import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { SaveStatus, type SaveState } from '../SaveStatus/SaveStatus';
import { Board } from '../../../../elements/Board/Board';
import { MoveList } from '../MoveList/MoveList';
import { MoveNav } from '../MoveNav/MoveNav';
import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';
import { editorReducer } from '../editorReducer/editorReducer';
import { linePosition } from '../linePosition/linePosition';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = { name: string; side: 'white' | 'black' };

export function MoveTreeEditor({ name, side }: MoveTreeEditorProps) {
  const [state, dispatch] = useReducer(editorReducer, {
    tree: [],
    path: [],
    ply: 0,
  });
  const line = useMemo(
    () => state.path.slice(0, state.ply),
    [state.path, state.ply],
  );
  const position = useMemo(() => linePosition(line), [line]);

  // PROTOTYPE: fake autosave. 1s debounce, then a 700ms fake save.
  // ?saveFail fails every save; ?saveStatus=saving|saved|error pins a state.
  const params = new URLSearchParams(window.location.search);
  const pinned = params.get('saveStatus') as SaveState | null;
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const debounce = setTimeout(() => {
      setSaveState('saving');
      setTimeout(
        () => setSaveState(params.has('saveFail') ? 'error' : 'saved'),
        700,
      );
    }, 1000);
    return () => clearTimeout(debounce);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.tree]);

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
            <>
              <SaveStatus state={pinned ?? saveState} />
              <MoveList
                tree={state.tree}
                current={line}
                onJump={(to) => dispatch({ type: 'jump', line: to })}
              />
            </>
          ) : undefined
        }
      />
    </MoveTreeLayout>
  );
}
