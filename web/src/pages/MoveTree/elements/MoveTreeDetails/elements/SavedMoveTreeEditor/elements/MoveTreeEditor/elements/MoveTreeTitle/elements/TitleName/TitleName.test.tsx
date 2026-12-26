import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { TitleName } from './TitleName';

const NAME = 'Najdorf Sicilian with the English Attack';

afterEach(() => {
  vi.restoreAllMocks();
});

const nameButton = () => screen.getByRole('button', { name: NAME });
const fullName = () => screen.queryByRole('paragraph');

const renderName = ({ textWidth }: { textWidth: number }) => {
  // mock-reason: jsdom does no layout, so every width is 0.
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(textWidth);
  // mock-reason: jsdom does no layout, so every width is 0.
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(200);
  render(<TitleName name={NAME} />);
};

const renderOpened = () => {
  renderName({ textWidth: 201 });
  fireEvent.click(nameButton());
  expect(fullName()).toHaveTextContent(NAME);
};

it('shows a cut short name in full when clicked, until clicked again', () => {
  // Given a name too long for its line
  renderName({ textWidth: 201 });
  expect(fullName()).not.toBeInTheDocument();
  expect(nameButton()).toHaveAttribute('aria-expanded', 'false');

  // When it is clicked
  fireEvent.click(nameButton());

  // Then it shows in full
  expect(fullName()).toHaveTextContent(NAME);
  expect(nameButton()).toHaveAttribute('aria-expanded', 'true');

  // And only the click of a second press closes it
  fireEvent.pointerDown(nameButton());
  expect(fullName()).toBeInTheDocument();
  fireEvent.click(nameButton());
  expect(fullName()).not.toBeInTheDocument();
});

it('does nothing when a name that fits is clicked', () => {
  // Given a name exactly as wide as its line
  renderName({ textWidth: 200 });

  // When it is clicked
  fireEvent.click(nameButton());

  // Then nothing opens
  expect(fullName()).not.toBeInTheDocument();
});

it('closes on a press elsewhere, even if the button never had focus', () => {
  // Given an opened name, without focus as in Safari
  renderOpened();
  expect(nameButton()).not.toHaveFocus();

  // When the page is pressed elsewhere
  fireEvent.pointerDown(document.body);

  // Then the full name closes
  expect(fullName()).not.toBeInTheDocument();
});

it('closes on Escape, and only on Escape', () => {
  // Given an opened name
  renderOpened();

  // When another key is pressed, then Escape
  fireEvent.keyDown(document.body, { key: 'ArrowLeft' });
  expect(fullName()).toBeInTheDocument();
  fireEvent.keyDown(document.body, { key: 'Escape' });

  // Then only Escape closed it
  expect(fullName()).not.toBeInTheDocument();
});

it('closes when focus moves on', () => {
  // Given an opened name
  renderOpened();

  // When focus leaves it
  fireEvent.blur(nameButton());

  // Then the full name closes
  expect(fullName()).not.toBeInTheDocument();
});
