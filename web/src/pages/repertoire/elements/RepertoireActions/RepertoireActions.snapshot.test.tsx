import { render } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { RepertoireActions } from './RepertoireActions';

describe('RepertoireActions', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <RepertoireActions
        namingMoveTree
        namingFolder={false}
        moveTreeOpener={createRef()}
        folderOpener={createRef()}
        onMoveTree={() => {}}
        onFolder={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
