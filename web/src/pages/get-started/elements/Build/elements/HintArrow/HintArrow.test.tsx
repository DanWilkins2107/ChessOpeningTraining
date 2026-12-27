import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { START_FEN } from '../../../../../../tests-shared/startPosition';
import { HintArrow } from './HintArrow';

it('draws nothing for a move the position does not allow', () => {
  const { container } = render(
    <HintArrow fen={START_FEN} san="Qh5" orientation="white" />,
  );

  expect(container).toBeEmptyDOMElement();
});
