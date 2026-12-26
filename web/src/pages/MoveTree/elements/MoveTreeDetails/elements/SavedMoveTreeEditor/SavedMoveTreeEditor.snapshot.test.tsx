import { screen } from '@testing-library/react';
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
    await screen.findByRole('heading', { name: 'Italian' });
    expect(container).toMatchSnapshot();
  });
});
