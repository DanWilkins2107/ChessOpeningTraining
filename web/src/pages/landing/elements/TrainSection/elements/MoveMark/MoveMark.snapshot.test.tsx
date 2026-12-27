import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveMark } from './MoveMark';

describe('MoveMark', () => {
  it('matches snapshot for a right and a wrong move', () => {
    const { container } = render(
      <>
        <MoveMark square="a8" right />
        <MoveMark square="h1" right={false} />
      </>,
    );
    expect(container).toMatchSnapshot();
  });
});
