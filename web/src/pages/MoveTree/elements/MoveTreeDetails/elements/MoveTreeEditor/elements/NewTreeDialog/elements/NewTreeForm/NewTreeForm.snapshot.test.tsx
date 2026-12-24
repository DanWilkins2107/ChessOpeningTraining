import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../tests-shared/withQueryClient';
import { NewTreeForm } from './NewTreeForm';

describe('NewTreeForm', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <NewTreeForm
          treeName="Italian"
          side="white"
          folderId={null}
          line={['e4']}
          onCreated={() => {}}
          onCancel={() => {}}
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
