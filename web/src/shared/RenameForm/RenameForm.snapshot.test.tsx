import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../tests-shared/withQueryClient';
import { RenameForm } from './RenameForm';

describe('RenameForm', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <RenameForm
          table="folders"
          id="a4f1"
          name="London"
          onRenamed={() => Promise.resolve()}
          onClose={() => {}}
        >
          icon
        </RenameForm>,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
