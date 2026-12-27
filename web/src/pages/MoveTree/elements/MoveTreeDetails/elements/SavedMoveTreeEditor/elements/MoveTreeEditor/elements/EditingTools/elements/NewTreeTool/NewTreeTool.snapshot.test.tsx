import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NewTreeTool } from './NewTreeTool';

describe('NewTreeTool', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <NewTreeTool
        source={{
          name: 'Italian',
          side: 'white',
          startFen: null,
          folderId: null,
          moves: [],
          line: ['e4'],
        }}
        newTree={{
          open: false,
          onOpenChange: () => {},
          onRemoveLine: async () => true,
        }}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
