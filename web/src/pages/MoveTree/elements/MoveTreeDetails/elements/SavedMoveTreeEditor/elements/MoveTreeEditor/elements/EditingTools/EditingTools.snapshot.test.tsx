import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EditingTools } from './EditingTools';

describe('EditingTools', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EditingTools
        open
        onToggle={() => {}}
        canMakeMainLine
        canPromote
        canCreateTree
        canDelete
        onMakeMainLine={() => {}}
        onPromote={() => {}}
        onNewTree={() => {}}
        onDelete={() => {}}
        commentBox={{
          line: ['e4', 'e5'],
          comment: 'The classical reply',
          onComment: () => {},
        }}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
