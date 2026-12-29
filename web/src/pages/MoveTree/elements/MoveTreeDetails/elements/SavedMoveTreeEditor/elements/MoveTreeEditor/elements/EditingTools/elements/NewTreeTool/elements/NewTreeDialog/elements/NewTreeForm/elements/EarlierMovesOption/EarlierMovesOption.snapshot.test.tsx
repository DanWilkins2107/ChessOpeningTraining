import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../../../../../../../tests-shared/moveNode';
import { EarlierMovesOption } from './EarlierMovesOption';

describe('EarlierMovesOption', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EarlierMovesOption
        source={{
          name: 'Italian',
          side: 'white',
          startFen: null,
          folderId: null,
          moves: [move('e4')],
          line: ['e4'],
        }}
        checked
        disabled={false}
        onChange={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
