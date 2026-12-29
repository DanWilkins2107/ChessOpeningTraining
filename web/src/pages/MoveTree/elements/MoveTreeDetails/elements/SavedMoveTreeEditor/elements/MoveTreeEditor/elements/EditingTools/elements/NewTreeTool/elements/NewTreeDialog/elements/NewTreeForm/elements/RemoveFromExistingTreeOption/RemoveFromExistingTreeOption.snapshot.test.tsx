import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../../../../../../../tests-shared/moveNode';
import { RemoveFromExistingTreeOption } from './RemoveFromExistingTreeOption';

describe('RemoveFromExistingTreeOption', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <RemoveFromExistingTreeOption
        source={{
          name: 'Italian',
          side: 'white',
          startFen: null,
          folderId: null,
          moves: [move('e4')],
          line: ['e4'],
        }}
        includeEarlierMoves
        checked={false}
        disabled={false}
        onChange={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
