import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildMoveTreeFolder } from '../../../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { FolderOption } from './FolderOption';

describe('FolderOption', () => {
  it('matches snapshot', () => {
    const folder = buildMoveTreeFolder({ id: 'f1' });
    const { container } = render(
      <ul>
        <FolderOption
          folder={folder}
          folders={[folder]}
          moveTrees={[
            buildMoveTreeSummary({ id: 't1', folder_id: 'f1' }),
            buildMoveTreeSummary({ id: 't2', folder_id: 'f1' }),
          ]}
          learnedPercents={new Map([['t1', 46]])}
          chosen={new Set(['t1'])}
          onToggle={() => {}}
        />
      </ul>,
    );
    expect(container).toMatchSnapshot();
  });
});
