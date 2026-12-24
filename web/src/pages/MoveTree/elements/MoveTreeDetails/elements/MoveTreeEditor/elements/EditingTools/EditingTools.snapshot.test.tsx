import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EditingTools } from './EditingTools';

describe('EditingTools', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EditingTools
        open
        onToggle={() => {}}
        canMakeMainLine
        canPromote
        canDelete
        onMakeMainLine={() => {}}
        onPromote={() => {}}
        onDelete={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
