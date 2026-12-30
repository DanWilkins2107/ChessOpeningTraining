import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../tests-shared/moveNode';
import { Moves } from './Moves';

it('renders a main line with a sideline', () => {
  const { container } = render(
    <Moves
      source={[move('e4', move('e5'), move('c5'))]}
      buttons={new Map()}
      actions={{ current: { setState: () => {} } }}
      canEditComments={false}
    />,
  );
  expect(container).toMatchSnapshot();
});
