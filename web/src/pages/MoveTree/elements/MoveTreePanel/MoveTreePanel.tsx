import type { ReactNode } from 'react';
import { Tabs } from '../Tabs/Tabs';
import { PanelEmptyState } from '../PanelEmptyState/PanelEmptyState';

export function MoveTreePanel({
  moves,
  book,
}: {
  moves?: ReactNode;
  book?: ReactNode;
}) {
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
