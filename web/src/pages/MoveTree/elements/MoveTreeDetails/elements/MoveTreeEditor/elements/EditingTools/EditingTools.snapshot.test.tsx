import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EditingTools } from './EditingTools';

describe('EditingTools', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EditingTools
        canMakeMainLine
        canPromote
        onMakeMainLine={() => {}}
        onPromote={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
