import type { ReactNode } from 'react';
import { Tabs } from '../Tabs/Tabs';
import { PanelEmptyState } from '../PanelEmptyState/PanelEmptyState';

export function MoveTreePanel({
  moves,
  engine,
  initialTab,
}: {
  moves?: ReactNode;
  engine?: ReactNode;
  initialTab?: number;
}) {
  return (
    <Tabs
      label="Move tree panel"
      initialTab={initialTab}
      tabs={[
        {
          label: 'Moves',
          content: moves ?? (
            <PanelEmptyState
              title="No moves yet"
              hint="Play a move on the board to start this tree."
            />
          ),
        },
        {
          label: 'Engine',
          content: engine ?? (
            <PanelEmptyState
              title="No engine lines"
              hint="Engine analysis for this position will show here."
            />
          ),
        },
        {
          label: 'Book',
          content: (
            <PanelEmptyState
              title="No book moves"
              hint="Opening book moves for this position will show here."
            />
          ),
        },
      ]}
    />
  );
}
