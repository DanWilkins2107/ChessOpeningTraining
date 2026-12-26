import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { TitleName } from './TitleName';

const NAME = 'Najdorf Sicilian with the English Attack';

afterEach(() => {
  vi.restoreAllMocks();
});

const nameButton = () => screen.getByRole('button', { name: NAME });
const fullName = () => screen.queryByRole('paragraph');

const setTextWidth = (textWidth: number) =>
  // mock-reason: jsdom does no layout, so every width is 0.
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(textWidth);

const renderName = ({ textWidth }: { textWidth: number }) => {
  setTextWidth(textWidth);
  // mock-reason: jsdom does no layout, so every width is 0.
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(200);
  return render(<TitleName name={NAME} />);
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

it('is plain text when the name fits', () => {
  // Given a name exactly as wide as its line
  renderName({ textWidth: 200 });

  // Then it is a heading with nothing to press
  expect(screen.getByRole('heading', { name: NAME })).toBeInTheDocument();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('becomes a button when a new name is cut short', () => {
  // Given a name that fits
  const { rerender } = renderName({ textWidth: 200 });

  // When it is renamed to one that doesn't
  setTextWidth(201);
  rerender(<TitleName name="Longer" />);

  // Then it can be pressed
  expect(screen.getByRole('button', { name: 'Longer' })).toBeInTheDocument();
});

it('follows the window as the name stops and starts fitting', () => {
  // Given an opened name
  renderOpened();

  // When the window grows until the name fits
  setTextWidth(200);
  fireEvent(window, new Event('resize'));

  // Then it is plain text, with the full name closed
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  expect(fullName()).not.toBeInTheDocument();

  // And shrinking the window brings the button back, still closed
  setTextWidth(201);
  fireEvent(window, new Event('resize'));
  expect(nameButton()).toHaveAttribute('aria-expanded', 'false');
  expect(fullName()).not.toBeInTheDocument();
});

it('becomes a button when the web font loads and the name stops fitting', () => {
  // Given a name that fits in the fallback font
  renderName({ textWidth: 200 });

  // When the wider web font loads
  setTextWidth(201);
  act(() => {
    document.fonts.dispatchEvent(new Event('loadingdone'));
  });

  // Then it can be pressed
  expect(nameButton()).toBeInTheDocument();
});

it('stops following the window and web font once gone', () => {
  // Given a name that has left the page
  const { unmount } = renderName({ textWidth: 201 });
  // mock-reason: a leftover listener shows nowhere on the page.
  const removed = vi.spyOn(window, 'removeEventListener');
  // mock-reason: a leftover listener shows nowhere on the page.
  const fontsRemoved = vi.spyOn(document.fonts, 'removeEventListener');
  unmount();

  // Then nothing still listens for a resize or a font
  expect(removed).toHaveBeenCalledWith('resize', expect.any(Function));
  expect(fontsRemoved).toHaveBeenCalledWith(
    'loadingdone',
    expect.any(Function),
  );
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
