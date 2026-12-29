import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SwitchOption } from './SwitchOption';

describe('SwitchOption', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <SwitchOption
        label="Include earlier moves"
        hint="Starts from the position after 1. e4."
        checked={false}
        disabled={false}
        onChange={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
