import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { STUB_LINES } from '../../../../shared/stubLines/stubLines.constants';
import { LinePrompt } from './LinePrompt';

describe('LinePrompt', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <LinePrompt
        play={STUB_LINES[1]}
        missedPaths={[]}
        moves={['e4']}
        asking
        feedback={undefined}
        onGiveUp={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
