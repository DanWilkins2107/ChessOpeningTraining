// PROTOTYPE: drag to reorder/move in the repertoire tree. Pointer events, no library.
import { useQueryClient } from '@tanstack/react-query';
import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import './TreeDrag.css';

type Kind = 'folder' | 'tree';
type Drop =
  | { mode: 'before' | 'after'; targetId: string; parent: string | null }
  | { mode: 'into'; targetId: string; parent: string };

type DragState = { id: string; kind: Kind } | null;

type Ctx = {
  drag: DragState;
  drop: Drop | null;
  start: (e: React.PointerEvent, id: string, kind: Kind) => void;
};

const TreeDragContext = createContext<Ctx>({
  drag: null,
  drop: null,
  start: () => {},
});

export function useTreeDrag() {
  return useContext(TreeDragContext);
}

type Rep = {
  folders: { id: string; parent_id: string | null }[];
  move_trees: { id: string; folder_id: string | null }[];
};

function applyMove(rep: Rep, kind: Kind, id: string, drop: Drop): Rep {
  const parentKey = kind === 'folder' ? 'parent_id' : 'folder_id';
  const list = (kind === 'folder' ? rep.folders : rep.move_trees) as Record<
    string,
    unknown
  >[];
  const item = list.find((x) => x.id === id)!;
  const rest = list.filter((x) => x.id !== id);
  const newParent = drop.mode === 'into' ? drop.targetId : drop.parent;
  const moved = { ...item, [parentKey]: newParent };
  let index: number;
  if (drop.mode === 'into') {
    let lastSibling = -1;
    rest.forEach((x, i) => {
      if (x[parentKey] === newParent) lastSibling = i;
    });
    index = lastSibling === -1 ? rest.length : lastSibling + 1;
  } else {
    const target = rest.findIndex((x) => x.id === drop.targetId);
    index = drop.mode === 'before' ? target : target + 1;
  }
  rest.splice(index, 0, moved);
  // Real build: supabase.rpc(kind === 'folder' ? 'move_folder' : 'move_move_tree', { id, parent_id|folder_id, position })
  return kind === 'folder'
    ? { ...rep, folders: rest as Rep['folders'] }
    : { ...rep, move_trees: rest as Rep['move_trees'] };
}

function rowRects() {
  const rects = new Map<string, DOMRect>();
  document
    .querySelectorAll<HTMLElement>('[data-drag-row][data-id]')
    .forEach((el) => rects.set(el.dataset.id!, el.getBoundingClientRect()));
  return rects;
}

export function TreeDragProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [drag, setDrag] = useState<DragState>(null);
  const [drop, setDrop] = useState<Drop | null>(null);
  const dropRef = useRef<Drop | null>(null);
  const flip = useRef<Map<string, DOMRect> | null>(null);

  // FLIP: slide rows from where they were to where they landed.
  useLayoutEffect(() => {
    const before = flip.current;
    if (!before) return;
    flip.current = null;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document
      .querySelectorAll<HTMLElement>('[data-drag-row][data-id]')
      .forEach((el) => {
        const old = before.get(el.dataset.id!);
        if (!old) return;
        const now = el.getBoundingClientRect();
        const dy = old.top - now.top;
        const dx = old.left - now.left;
        if (!dy && !dx) return;
        el.animate(
          [
            { transform: `translate(${dx}px, ${dy}px)` },
            { transform: 'translate(0, 0)' },
          ],
          { duration: 200, easing: 'cubic-bezier(0.2, 0, 0, 1)' },
        );
      });
  });

  function setDropBoth(d: Drop | null) {
    dropRef.current = d;
    setDrop(d);
  }

  function start(e: React.PointerEvent, id: string, kind: Kind) {
    if (e.button !== 0) return;
    e.preventDefault();
    const row = (e.currentTarget as HTMLElement).closest<HTMLElement>(
      '[data-drag-row]',
    )!;
    const rect = row.getBoundingClientRect();
    const offsetY = e.clientY - rect.top;
    const ghost = row.cloneNode(true) as HTMLElement;
    ghost.classList.add('tree-drag-ghost');
    ghost.style.width = `${rect.width}px`;
    ghost.style.transform = `translate(${rect.left}px, ${rect.top}px)`;
    document.body.append(ghost);
    document.body.classList.add('tree-dragging');
    setDrag({ id, kind });

    function move(ev: PointerEvent) {
      ghost.style.transform = `translate(${rect.left}px, ${ev.clientY - offsetY}px)`;
      const el = document
        .elementFromPoint(ev.clientX, ev.clientY)
        ?.closest<HTMLElement>('[data-drag-row]');
      if (!el) return;
      const tKind = el.dataset.kind;
      const tId = el.dataset.id!;
      const parent = el.dataset.parent || null;
      const r = el.getBoundingClientRect();
      const upper = ev.clientY < r.top + r.height / 2;
      if (tId === id) return setDropBoth(null);
      if (kind === 'tree') {
        if (tKind === 'folder')
          return setDropBoth({ mode: 'into', targetId: tId, parent: tId });
        if (tKind === 'empty')
          return setDropBoth({ mode: 'into', targetId: parent!, parent: parent! });
        if (tKind === 'tree')
          return setDropBoth({
            mode: upper ? 'before' : 'after',
            targetId: tId,
            parent,
          });
      } else if (tKind === 'folder') {
        return setDropBoth({
          mode: upper ? 'before' : 'after',
          targetId: tId,
          parent,
        });
      }
      setDropBoth(null);
    }

    function end(ev: PointerEvent) {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      document.body.classList.remove('tree-dragging');
      const d = ev.type === 'pointerup' ? dropRef.current : null;
      const target = d
        ? document.querySelector<HTMLElement>(`[data-drag-row][data-id="${id}"]`)
        : null;
      setDrag(null);
      setDropBoth(null);
      if (!d) {
        ghost.remove();
        return;
      }
      flip.current = rowRects();
      // Ghost from where it was dropped stays in the FLIP: rows slide, ghost fades.
      ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150 })
        .finished.then(() => ghost.remove());
      void target;
      queryClient.setQueriesData<Rep>({ queryKey: ['repertoire'] }, (rep) =>
        rep ? applyMove(rep, kind, id, d) : rep,
      );
    }

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  }

  return (
    <TreeDragContext.Provider value={{ drag, drop, start }}>
      {children}
    </TreeDragContext.Provider>
  );
}

export function dropClass(drop: Drop | null, id: string) {
  if (!drop || drop.targetId !== id) return '';
  return ` tree-drop-${drop.mode}`;
}

export function DragHandle({
  id,
  kind,
  name,
}: {
  id: string;
  kind: Kind;
  name: string;
}) {
  const { start } = useTreeDrag();
  return (
    <span
      className="tree-drag-handle"
      role="button"
      aria-label={`Move ${name}`}
      title="Drag to move"
      onPointerDown={(e) => {
        e.stopPropagation();
        start(e, id, kind);
      }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="6" r="1.6" />
        <circle cx="15" cy="6" r="1.6" />
        <circle cx="9" cy="12" r="1.6" />
        <circle cx="15" cy="12" r="1.6" />
        <circle cx="9" cy="18" r="1.6" />
        <circle cx="15" cy="18" r="1.6" />
      </svg>
    </span>
  );
}
