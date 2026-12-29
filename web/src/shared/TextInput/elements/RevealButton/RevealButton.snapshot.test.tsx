import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RevealButton } from './RevealButton';

describe('RevealButton', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <RevealButton revealed={false} onToggle={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
