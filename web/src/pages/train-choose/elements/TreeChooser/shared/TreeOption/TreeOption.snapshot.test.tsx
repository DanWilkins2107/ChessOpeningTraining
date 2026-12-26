import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildRepertoireMoveTree } from '../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { TreeOption } from './TreeOption';

describe('TreeOption', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ul>
        <TreeOption
          moveTree={buildRepertoireMoveTree()}
          chosen={new Set()}
          onToggle={() => {}}
        />
      </ul>,
    );
    expect(container).toMatchSnapshot();
  });
});
