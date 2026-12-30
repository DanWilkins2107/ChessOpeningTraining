import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { InlineTokenText } from './InlineTokenText';

it('renders an opening bracket', () => {
  const { container } = render(
    <InlineTokenText token={{ kind: 'openBracket' }} />,
  );
  expect(container).toMatchSnapshot();
});
