import { renderInMoveList } from '../../../../../../../../../../tests-shared/renderInMoveList';
import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../tests-shared/moveNode';
import { MoveListEntry } from './MoveListEntry';

const e5 = { san: 'e5', line: ['e4', 'e5'], label: '1... e5' };
const variation = { node: move('e5'), line: e5.line, ply: 1 };

it('renders a sideline as rows', () => {
  const { container } = renderInMoveList(
    <MoveListEntry
      item={{
        ...variation,
        kind: 'rows',
        depth: 1,
        items: [{ kind: 'row', number: 1, black: e5 }],
      }}
    />,
  );
  expect(container).toMatchSnapshot();
});

it('renders a deep sideline as inline text', () => {
  const { container } = renderInMoveList(
    <MoveListEntry
      item={{
        ...variation,
        kind: 'inline',
        depth: 4,
        tokens: [
          { kind: 'number', text: '1...' },
          { kind: 'move', move: e5 },
        ],
      }}
    />,
  );
  expect(container).toMatchSnapshot();
});
