import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NewTreeForm } from './NewTreeForm';

describe('NewTreeForm', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <NewTreeForm
        treeName="Italian"
        side="white"
        folderId={null}
        line={['e4']}
        createMoveTree={() => {}}
        pending={false}
        error={undefined}
        onCancel={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
