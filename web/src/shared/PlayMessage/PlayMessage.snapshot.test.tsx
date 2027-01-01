import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PlayMessage } from './PlayMessage';

describe('PlayMessage', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <PlayMessage heading="Nothing yet" detail="Add moves">
        <button>Go</button>
      </PlayMessage>,
    );
    expect(container).toMatchSnapshot();
  });
});
