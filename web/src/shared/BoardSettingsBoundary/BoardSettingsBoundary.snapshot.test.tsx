import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Loading } from '../../tests-shared/loadStates';
import { withLoadedSettings } from '../../tests-shared/withLoadedSettings';
import { BoardSettingsBoundary } from './BoardSettingsBoundary';

describe('BoardSettingsBoundary', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withLoadedSettings(
        <BoardSettingsBoundary Loading={Loading}>
          A board
        </BoardSettingsBoundary>,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
