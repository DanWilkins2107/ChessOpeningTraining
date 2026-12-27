import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { SaveResult } from '../../../../../../../../shared/SaveResult/SaveResult';
import { RemovalMessage } from './RemovalMessage';

describe('RemovalMessage', () => {
  it.each<SaveResult>(['saved', 'failed', 'conflict', 'tooBig'])(
    'matches snapshot when the result is %s',
    (result) => {
      const { container } = render(
        <RemovalMessage
          result={result}
          removedMovesText="3. Bc4"
          treeName="Italian"
        />,
      );
      expect(container).toMatchSnapshot();
    },
  );
});
