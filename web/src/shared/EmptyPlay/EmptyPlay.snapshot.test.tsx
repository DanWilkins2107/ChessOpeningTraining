import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { withLoadedSettings } from '../../tests-shared/withLoadedSettings';
import { EmptyPlay } from './EmptyPlay';

describe('EmptyPlay', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withLoadedSettings(
        <EmptyPlay
          progress="No lines"
          heading="Nothing yet"
          detail="Add moves"
        />,
      ),
      {
        wrapper: MemoryRouter,
      },
    );
    expect(container).toMatchSnapshot();
  });
});
