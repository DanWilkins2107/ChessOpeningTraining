import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EditingTools } from './EditingTools';

describe('EditingTools', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EditingTools canDelete={false} onDelete={vi.fn()} />,
    );
    expect(container).toMatchSnapshot();
  });
});
