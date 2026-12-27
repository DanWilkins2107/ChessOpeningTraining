import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Board } from './Board';
import { withLoadedSettings } from '../../tests-shared/withLoadedSettings';

describe('Board', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withLoadedSettings(
        <Board position={new Promise<string>(() => {})} orientation="white" />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
