import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IconButton } from './IconButton';

describe('IconButton', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <IconButton label="Rename Italian" title="Rename" onClick={() => {}}>
        +
      </IconButton>,
    );
    expect(container).toMatchSnapshot();
  });
});
