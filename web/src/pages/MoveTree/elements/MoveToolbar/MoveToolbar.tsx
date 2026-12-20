import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import './MoveToolbar.css';

export const moveName = (line: string[]) => {
  const ply = line.length;
  const number = Math.ceil(ply / 2);
  return `${number}${ply % 2 === 1 ? '.' : '...'} ${line[ply - 1]}`;
};

const countMoves = (nodes: MoveNode[]): number =>
  nodes.reduce((sum, node) => sum + 1 + countMoves(node.children), 0);

// Index of each move of `line` among its siblings.
export function indexes(tree: MoveNode[], line: string[]) {
  const out: number[] = [];
  let nodes = tree;
  for (const san of line) {
    const i = nodes.findIndex((node) => node.san === san);
    if (i < 0) break;
    out.push(i);
    nodes = nodes[i].children;
  }
  return { out, after: countMoves(nodes) };
}

type MoveToolbarProps = {
  line: string[];
  tree: MoveNode[];
  notice: string | null;
  onMainLine: () => void;
  onPromote: () => void;
  onNewTree: () => void;
  onDelete: () => void;
};

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ICONS = {
  mainLine: 'M4 12h16M14 6l6 6-6 6',
  promote: 'M12 19V5M5 12l7-7 7 7',
  newTree:
    'M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9',
  delete: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6',
};

export function MoveToolbar({
  line,
  tree,
  notice,
  onMainLine,
  onPromote,
  onNewTree,
  onDelete,
}: MoveToolbarProps) {
  const picked = line.length > 0;
  const { out, after } = indexes(tree, line);
  const onMain = out.every((i) => i === 0);
  const first = out[out.length - 1] === 0;

  const tools = [
    {
      key: 'mainLine',
      label: 'Make main line',
      on: picked && !onMain,
      run: onMainLine,
    },
    {
      key: 'promote',
      label: 'Promote',
      on: picked && !first,
      run: onPromote,
    },
    {
      key: 'newTree',
      label: 'New tree',
      on: picked,
      run: onNewTree,
    },
  ] as const;

  return (
    <div className="move-toolbar" role="toolbar" aria-label="Move actions">
      <div className="move-toolbar-status" aria-live="polite">
        {notice ??
          (picked ? (
            <>
              <strong>{moveName(line)}</strong>
              <span className="move-toolbar-muted">
                {onMain ? ' main line' : ' sideline'}
                {after > 0
                  ? ` · ${after} move${after === 1 ? '' : 's'} after`
                  : ''}
              </span>
            </>
          ) : (
            <span className="move-toolbar-muted">Pick a move to edit it</span>
          ))}
      </div>
      <div className="move-toolbar-tools">
        {tools.map((tool) => (
          <button
            key={tool.key}
            type="button"
            className="move-toolbar-button"
            disabled={!tool.on}
            title={tool.label}
            aria-label={tool.label}
            onClick={tool.run}
          >
            <Icon d={ICONS[tool.key]} />
            <span className="move-toolbar-label">{tool.label}</span>
          </button>
        ))}
        <button
          type="button"
          className="move-toolbar-button move-toolbar-delete"
          disabled={!picked}
          title="Delete move and what follows"
          aria-label="Delete"
          onClick={onDelete}
        >
          <Icon d={ICONS.delete} />
          <span className="move-toolbar-label">Delete</span>
        </button>
      </div>
    </div>
  );
}
