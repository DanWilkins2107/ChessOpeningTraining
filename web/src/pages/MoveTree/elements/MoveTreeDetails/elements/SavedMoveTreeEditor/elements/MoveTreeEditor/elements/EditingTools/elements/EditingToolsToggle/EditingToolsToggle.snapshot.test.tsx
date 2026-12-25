import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EditingToolsToggle } from './EditingToolsToggle';

describe('EditingToolsToggle', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EditingToolsToggle open={false} onToggle={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
