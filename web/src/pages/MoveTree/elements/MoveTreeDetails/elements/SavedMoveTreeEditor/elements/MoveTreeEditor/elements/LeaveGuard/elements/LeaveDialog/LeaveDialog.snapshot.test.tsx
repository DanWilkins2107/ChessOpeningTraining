import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { neverSettles } from '../../../../../../../../../../../../tests-shared/neverSettles';
import { LeaveDialog } from './LeaveDialog';

describe('LeaveDialog', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <LeaveDialog
        saveNow={neverSettles}
        onLeave={() => {}}
        onStay={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
