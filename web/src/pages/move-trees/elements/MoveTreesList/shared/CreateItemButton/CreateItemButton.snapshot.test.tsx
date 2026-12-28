import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CreateItemButton } from './CreateItemButton';

describe('CreateItemButton', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <CreateItemButton
        label="New thing"
        expanded={false}
        focus={false}
        onClick={() => {}}
      >
        +
      </CreateItemButton>,
    );
    expect(container).toMatchSnapshot();
  });
});
