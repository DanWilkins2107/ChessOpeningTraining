import { describe, expect, it } from 'vitest';
import { renderSignedIn } from '../../../../tests-shared/renderSignedIn';
import { SavedMoveTreeEditor } from './SavedMoveTreeEditor';

describe('SavedMoveTreeEditor', () => {
  it('matches snapshot', async () => {
    const { container } = await renderSignedIn(
      <SavedMoveTreeEditor
        id="tree"
        name="Italian"
        side="white"
        refetch={() => Promise.resolve()}
      />,
    );
    // Loading, not the editor: its hidden tabs render at no set time.
    expect(container).toMatchSnapshot();
  });
});
