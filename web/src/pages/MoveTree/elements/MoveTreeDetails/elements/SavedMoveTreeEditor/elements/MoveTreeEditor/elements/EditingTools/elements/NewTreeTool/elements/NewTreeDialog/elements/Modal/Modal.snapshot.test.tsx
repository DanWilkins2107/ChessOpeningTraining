import { createRef } from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Modal } from './Modal';

describe('Modal', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <Modal
        ref={createRef()}
        titleId="title"
        locked={false}
        onClose={() => {}}
      >
        <h2 id="title">New move tree</h2>
      </Modal>,
    );
    expect(container).toMatchSnapshot();
  });
});
