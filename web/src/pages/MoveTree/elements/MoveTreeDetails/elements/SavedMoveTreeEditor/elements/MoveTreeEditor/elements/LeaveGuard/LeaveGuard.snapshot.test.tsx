import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withDataRouter } from '../../../../../../../../tests-shared/withDataRouter';
import { LeaveGuard } from './LeaveGuard';

describe('LeaveGuard', () => {
  it('matches snapshot', () => {
    const { element } = withDataRouter(
      <LeaveGuard
        isUnsaved={() => false}
        saveNow={() => Promise.resolve('saved')}
      />,
    );
    const { container } = render(element);
    expect(container).toMatchSnapshot();
  });
});
