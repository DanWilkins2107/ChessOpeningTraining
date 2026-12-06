import { Tabs } from '../Tabs/Tabs';
import './MoveTreePanel.css';

function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="move-tree-panel-empty">
      <p className="move-tree-panel-empty-title">{title}</p>
      <p className="move-tree-panel-empty-hint">{hint}</p>
    </div>
  );
}

export function MoveTreePanel() {
  return (
    <Tabs
      label="Move tree panel"
      tabs={[
        {
          label: 'Moves',
          content: (
            <EmptyState
              title="No moves yet"
              hint="Play a move on the board to start this tree."
            />
          ),
        },
        {
          label: 'Engine',
          content: (
            <EmptyState
              title="No engine lines"
              hint="Engine analysis for this position will show here."
            />
          ),
        },
        {
          label: 'Book',
          content: (
            <EmptyState
              title="No book moves"
              hint="Opening book moves for this position will show here."
            />
          ),
        },
      ]}
    />
  );
}
