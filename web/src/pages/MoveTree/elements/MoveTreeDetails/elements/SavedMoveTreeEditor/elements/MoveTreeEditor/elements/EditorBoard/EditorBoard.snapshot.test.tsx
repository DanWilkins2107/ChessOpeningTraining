import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withLoadedSettings } from '../../../../../../../../../../tests-shared/withLoadedSettings';
import { EditorBoard } from './EditorBoard';

describe('EditorBoard', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withLoadedSettings(
        <EditorBoard
          position={new Promise<string>(() => {})}
          orientation="white"
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
