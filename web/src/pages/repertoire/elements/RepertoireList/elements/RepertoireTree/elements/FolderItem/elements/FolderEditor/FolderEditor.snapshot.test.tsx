import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildRepertoireFolder } from '../../../../../../../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { withQueryClient } from '../../../../../../../../../../tests-shared/withQueryClient';
import { FolderEditor } from './FolderEditor';

describe('FolderEditor', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <FolderEditor
          editing="delete"
          folder={buildRepertoireFolder()}
          folders={[]}
          moveTrees={[]}
          expanded={false}
          onRenamedOrDeleted={() => Promise.resolve()}
          onClose={() => {}}
        >
          row
        </FolderEditor>,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
