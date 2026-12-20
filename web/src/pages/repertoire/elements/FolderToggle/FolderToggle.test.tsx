import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { FolderToggle } from './FolderToggle';

it('is a button named after the folder that controls its children', () => {
  // Given a collapsed folder called London
  // When its toggle renders
  render(
    <FolderToggle
      name="London"
      expanded={false}
      controls="kids"
      onToggle={() => {}}
    />,
  );

  // Then it is a collapsed button with a folder icon, pointing at the children
  const toggle = screen.getByRole('button', { name: 'London' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(toggle).toHaveAttribute('aria-controls', 'kids');
  expect(toggle.querySelector('.folder-tile')).toBeInTheDocument();
});

it('says when it is expanded', () => {
  // Given an expanded folder
  // When its toggle renders
  render(
    <FolderToggle name="London" expanded controls="kids" onToggle={() => {}} />,
  );

  // Then the button is marked expanded and the chevron turned
  const toggle = screen.getByRole('button', { name: 'London' });
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(toggle.querySelector('.folder-chevron-open')).toBeInTheDocument();
});

it('asks to toggle when clicked', () => {
  // Given a folder toggle
  const onToggle = vi.fn();
  render(
    <FolderToggle
      name="London"
      expanded={false}
      controls="kids"
      onToggle={onToggle}
    />,
  );

  // When it is clicked
  fireEvent.click(screen.getByRole('button', { name: 'London' }));

  // Then it calls onToggle
  expect(onToggle).toHaveBeenCalledOnce();
});
