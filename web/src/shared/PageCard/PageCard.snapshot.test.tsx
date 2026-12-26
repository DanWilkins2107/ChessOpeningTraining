import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageCard } from './PageCard';

describe('PageCard', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <PageCard heading="Sign up">Content</PageCard>,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot when wide', () => {
    const { container } = render(
      <PageCard heading="Account" wide>
        Content
      </PageCard>,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot with a danger heading', () => {
    const { container } = render(
      <PageCard heading="Delete account" danger>
        Content
      </PageCard>,
    );
    expect(container).toMatchSnapshot();
  });
});
