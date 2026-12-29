import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildMoveTreeSummary } from '../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { TreeOption } from './TreeOption';

describe('TreeOption', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ul>
        <TreeOption
          moveTree={buildMoveTreeSummary()}
          learnedPercents={new Map([['c3d4', 46]])}
          chosen={new Set()}
          onToggle={() => {}}
        />
      </ul>,
    );
    expect(container).toMatchSnapshot();
  });
});
