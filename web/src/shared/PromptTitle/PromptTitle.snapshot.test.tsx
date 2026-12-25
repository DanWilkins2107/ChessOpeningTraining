import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PromptTitle } from './PromptTitle';

describe('PromptTitle', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <PromptTitle side="black" heading="Black to move" detail="Caro-Kann" />,
    );
    expect(container).toMatchSnapshot();
  });
});
