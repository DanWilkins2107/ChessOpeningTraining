import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EditStartPositionButton } from './EditStartPositionButton';

it('matches snapshot', () => {
  const { container } = render(<EditStartPositionButton onClick={() => {}} />);
  expect(container).toMatchSnapshot();
});
