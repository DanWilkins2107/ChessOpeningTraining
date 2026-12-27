import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Welcome } from './Welcome';

describe('Welcome', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <Welcome level={undefined} onNext={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
