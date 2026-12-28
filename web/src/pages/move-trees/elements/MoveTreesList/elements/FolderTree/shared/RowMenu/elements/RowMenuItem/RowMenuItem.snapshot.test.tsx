import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RowMenuItem } from './RowMenuItem';

describe('RowMenuItem', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <RowMenuItem
        menuId="menu"
        action={{
          label: 'Delete',
          icon: 'x',
          variant: 'danger',
          onClick: () => {},
        }}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
