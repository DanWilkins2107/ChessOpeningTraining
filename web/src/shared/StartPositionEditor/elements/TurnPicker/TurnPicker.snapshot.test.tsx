import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { TurnPicker } from './TurnPicker';

it('matches snapshot', () => {
  const { container } = render(<TurnPicker turn="b" onChange={() => {}} />);
  expect(container).toMatchSnapshot();
});
