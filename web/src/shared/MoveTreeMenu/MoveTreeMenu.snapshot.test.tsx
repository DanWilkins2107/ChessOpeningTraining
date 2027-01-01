import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveTreeMenu } from './MoveTreeMenu';

it('matches snapshot', () => {
  const { container } = render(
    <MoveTreeMenu name="Italian" editJustClosed={false} startEdit={() => {}} />,
  );
  expect(container).toMatchSnapshot();
});
