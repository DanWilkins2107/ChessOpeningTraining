import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildRepertoireMoveTree } from '../../../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { withQueryClient } from '../../../../../../../../../../tests-shared/withQueryClient';
import { MoveTreeEditor } from './MoveTreeEditor';

describe('MoveTreeEditor', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <MoveTreeEditor
          editing="delete"
          moveTree={buildRepertoireMoveTree()}
          onRenamedOrDeleted={() => Promise.resolve()}
          onClose={() => {}}
        >
          row
        </MoveTreeEditor>,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
