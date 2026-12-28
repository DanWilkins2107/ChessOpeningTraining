import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../../../../../../../tests-shared/moveNode';
import { RemoveLineOption } from './RemoveLineOption';

describe('RemoveLineOption', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <RemoveLineOption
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
