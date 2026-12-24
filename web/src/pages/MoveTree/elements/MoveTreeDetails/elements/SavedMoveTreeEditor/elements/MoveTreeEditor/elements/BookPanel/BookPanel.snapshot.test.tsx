import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../tests-shared/withQueryClient';
import {
  bookReply,
  stubLichessBook,
} from '../../../../../../../../tests-shared/lichessBook';
import { BookPanel } from './BookPanel';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('BookPanel', () => {
  it('matches snapshot', async () => {
    stubLichessBook(() => bookReply(['e4', 50, 5, 45], ['d4', 40, 20, 40]));
    const { container } = render(
      withQueryClient(<BookPanel line={[]} onPlay={() => {}} />),
    );
    await screen.findByRole('button', { name: 'Play e4' });
    expect(container).toMatchSnapshot();
  });
});
