import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildRepertoireFolder } from '../../../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { FolderOption } from './FolderOption';

describe('FolderOption', () => {
  it('matches snapshot', () => {
    const folder = buildRepertoireFolder({ id: 'f1' });
    const { container } = render(
      <ul>
        <FolderOption
          folder={folder}
          folders={[folder]}
          moveTrees={[
            buildRepertoireMoveTree({ id: 't1', folder_id: 'f1' }),
            buildRepertoireMoveTree({ id: 't2', folder_id: 'f1' }),
          ]}
          chosen={new Set(['t1'])}
          onToggle={() => {}}
        />
      </ul>,
    );
    expect(container).toMatchSnapshot();
  });
});
