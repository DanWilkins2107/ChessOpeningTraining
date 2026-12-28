import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildRepertoireMoveTree } from '../../../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { withQueryClient } from '../../../../../../../../../../tests-shared/withQueryClient';
import { MoveTreeRowEditor } from './MoveTreeRowEditor';

describe('MoveTreeRowEditor', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <MoveTreeRowEditor
          editing="delete"
          moveTree={buildRepertoireMoveTree()}
          onRenamedOrDeleted={() => Promise.resolve()}
          onClose={() => {}}
        >
          row
        </MoveTreeRowEditor>,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
