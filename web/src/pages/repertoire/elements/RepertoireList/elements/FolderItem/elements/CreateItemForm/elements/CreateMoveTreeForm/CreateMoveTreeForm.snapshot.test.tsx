import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { createQueryClient } from '../../../../../../../../../../elements/createQueryClient/createQueryClient';
import { CreateMoveTreeForm } from './CreateMoveTreeForm';

describe('CreateMoveTreeForm', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <QueryClientProvider client={createQueryClient()}>
        <CreateMoveTreeForm
          folderId={null}
          onCreated={() => {}}
          onCancel={() => {}}
        />
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
