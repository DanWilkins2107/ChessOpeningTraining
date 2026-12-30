import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveButton } from './MoveButton';

it('renders a move', () => {
  const { container } = render(
    <MoveButton move={{ san: 'e4', line: ['e4'], label: '1. e4' }} />,
  );
  expect(container).toMatchSnapshot();
});
