import { describe, expect, it } from 'vitest';
import { renderSignedIn } from '../../../../tests-shared/renderSignedIn';
import { SavedMoveTreeEditor } from './SavedMoveTreeEditor';

describe('SavedMoveTreeEditor', () => {
  it('matches snapshot', async () => {
    const { container } = await renderSignedIn(
      <SavedMoveTreeEditor
        id="tree"
        moveTree={{
          name: 'Italian',
          side: 'white',
          start_fen: null,
          folder_id: null,
        }}
        refetch={() => Promise.resolve()}
      />,
    );
    // Loading, not the editor: its hidden tabs render at no set time.
    expect(container).toMatchSnapshot();
  });
});
