import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextInput } from './TextInput';

describe('TextInput', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <TextInput
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
      />,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot as a password', () => {
    const { container } = render(
      <TextInput
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
      />,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot with an error and a hidden label', () => {
    const { container } = render(
      <TextInput
        label="FEN"
        labelHidden
        name="fen"
        type="text"
        autoComplete="off"
        placeholder="Paste a FEN"
        spellCheck={false}
        error="Please enter a valid FEN."
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
