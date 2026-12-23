import { describe, expect, it } from 'vitest';
import { renderMoveTreeDetails } from '../../tests-shared/moveTreeDetails';

describe('MoveTreeDetails', () => {
  it('matches snapshot', async () => {
    const { container } = await renderMoveTreeDetails(null);
    expect(container).toMatchSnapshot();
  });
});
