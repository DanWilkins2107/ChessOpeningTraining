import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../../../../../tests-shared/moveNode';
import { NewTreeForm } from './NewTreeForm';

describe('NewTreeForm', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <NewTreeForm
        source={{
          name: 'Italian',
          side: 'white',
          startFen: null,
          folderId: null,
          moves: [move('e4')],
          line: ['e4'],
        }}
        createMoveTree={() => {}}
        pending={false}
        error={undefined}
        options={{ includeEarlierMoves: true, removeFromExistingTree: false }}
        onOptionsChange={() => {}}
        onCancel={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
