import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EditStartPositionDialog } from './EditStartPositionDialog';

describe('EditStartPositionDialog', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EditStartPositionDialog
        name="Italian"
        side="white"
        startFen={null}
        onClose={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
