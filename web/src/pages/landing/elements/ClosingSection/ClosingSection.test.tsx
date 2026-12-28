import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import {
  observerCreated,
  disconnect,
  fakeIntersectionObserver,
  observe,
  reportOnScreen,
} from '../../tests-shared/fakeIntersectionObserver';
import { ClosingSection } from './ClosingSection';

beforeEach(() => {
  fakeIntersectionObserver();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

const renderSection = () =>
  render(<ClosingSection />, { wrapper: MemoryRouter });

const section = () => screen.getByRole('heading').parentElement;

it('keeps the pieces down until the section is well on screen', () => {
  // Given the section below the screen
  renderSection();

  // When it is still not on screen
  reportOnScreen(false);

  // Then the pieces stay down, and it keeps watching
  expect(section()).toHaveAttribute('data-seen', 'false');
  expect(observe).toHaveBeenCalledExactlyOnceWith(section());
  expect(observerCreated).toHaveBeenCalledExactlyOnceWith({ threshold: 0.4 });
  expect(disconnect).not.toHaveBeenCalled();
});

it('raises the pieces once, when the section comes on screen', () => {
  // Given the section below the screen
  renderSection();

  // When it comes on screen
  reportOnScreen(false, true);

  // Then the pieces rise, and it stops watching
  expect(section()).toHaveAttribute('data-seen', 'true');
  expect(disconnect).toHaveBeenCalledOnce();
});

it('stops watching once it is gone', () => {
  // Given the section below the screen
  const { unmount } = renderSection();

  // When it leaves the page
  unmount();

  // Then it no longer watches
  expect(disconnect).toHaveBeenCalledOnce();
});
