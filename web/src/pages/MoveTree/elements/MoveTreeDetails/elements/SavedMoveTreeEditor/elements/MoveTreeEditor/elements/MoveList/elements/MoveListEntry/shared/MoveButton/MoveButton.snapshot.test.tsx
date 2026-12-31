import { renderInMoveList } from '../../../../../../../../../../../../tests-shared/renderInMoveList';
import { expect, it } from 'vitest';
import { MoveButton } from './MoveButton';

it('renders a move', () => {
  const { container } = renderInMoveList(
    <MoveButton move={{ san: 'e4', line: ['e4'], label: '1. e4' }} />,
  );
  expect(container).toMatchSnapshot();
});
