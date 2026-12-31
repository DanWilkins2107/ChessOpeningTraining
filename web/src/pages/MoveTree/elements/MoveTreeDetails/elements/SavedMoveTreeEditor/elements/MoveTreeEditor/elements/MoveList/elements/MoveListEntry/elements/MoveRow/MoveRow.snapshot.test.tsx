import { renderInMoveList } from '../../../../../../../../../../../../tests-shared/renderInMoveList';
import { expect, it } from 'vitest';
import { MoveRow } from './MoveRow';

it('renders a row starting with a black move', () => {
  const { container } = renderInMoveList(
    <MoveRow
      row={{
        kind: 'row',
        number: 1,
        black: { san: 'c5', line: ['e4', 'c5'], label: '1... c5' },
      }}
    />,
  );
  expect(container).toMatchSnapshot();
});
