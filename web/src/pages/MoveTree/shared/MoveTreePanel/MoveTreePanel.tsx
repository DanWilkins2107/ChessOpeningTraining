import type { ReactNode } from 'react';
import { Tabs } from './elements/Tabs/Tabs';
import { PanelEmptyState } from './elements/PanelEmptyState/PanelEmptyState';

type MoveTreePanelProps = { moves?: ReactNode; book?: ReactNode };

export function MoveTreePanel({ moves, book }: MoveTreePanelProps) {
  return (
    <Tabs
      label="Move tree panel"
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
          content: (
            <PanelEmptyState
              title="No engine lines"
              hint="Engine analysis for this position will show here."
            />
          ),
        },
        {
          label: 'Book',
          content: book ?? (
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
