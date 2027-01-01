import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AttackMarks } from './AttackMarks';

describe('AttackMarks', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <AttackMarks from="c7" targets={['a8', 'e8']} />,
    );
    expect(container).toMatchSnapshot();
  });
});
