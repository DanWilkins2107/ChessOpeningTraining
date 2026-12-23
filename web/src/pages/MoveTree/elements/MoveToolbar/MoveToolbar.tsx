import { useState } from 'react';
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
function indexes(tree: MoveNode[], line: string[]) {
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
  onMainLine: () => void;
  onPromote: () => void;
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
  delete: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6',
  collapse: 'M6 15l6-6 6 6',
  expand: 'M6 9l6 6 6-6',
};

export function MoveToolbar({
  line,
  tree,
  onMainLine,
  onPromote,
  onDelete,
}: MoveToolbarProps) {
  const [open, setOpen] = useState(true);
  const picked = line.length > 0;
  const { out } = indexes(tree, line);
  const onMain = out.every((i) => i === 0);
  const first = out[out.length - 1] === 0;

  const tools = [
    {
      key: 'mainLine',
      label: 'Make main line',
      on: picked && !onMain,
      run: onMainLine,
      danger: false,
    },
    {
      key: 'promote',
      label: 'Promote',
      on: picked && !first,
      run: onPromote,
      danger: false,
    },
    { key: 'delete', label: 'Delete', on: picked, run: onDelete, danger: true },
  ] as const;

  return (
    <div
      className={`move-toolbar${open ? '' : ' move-toolbar-collapsed'}`}
      role="toolbar"
      aria-label="Move actions"
    >
      <div className="move-toolbar-tools">
        {tools.map((tool) => (
          <button
            key={tool.key}
            type="button"
            className={`move-toolbar-button${tool.danger ? ' move-toolbar-delete' : ''}`}
            disabled={!tool.on}
            title={tool.label}
            aria-label={tool.label}
            onClick={tool.run}
          >
            <Icon d={ICONS[tool.key]} />
            {open && <span className="move-toolbar-label">{tool.label}</span>}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="move-toolbar-toggle"
        aria-expanded={open}
        aria-label={open ? 'Collapse tools' : 'Expand tools'}
        title={open ? 'Collapse tools' : 'Expand tools'}
        onClick={() => setOpen(!open)}
      >
        <Icon d={open ? ICONS.collapse : ICONS.expand} />
      </button>
    </div>
  );
}
