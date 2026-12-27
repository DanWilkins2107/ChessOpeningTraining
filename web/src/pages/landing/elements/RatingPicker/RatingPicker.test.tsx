import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { setReducedMotion } from '../../../../tests-shared/setReducedMotion';
import { RatingPicker } from './RatingPicker';

const IN_PAGE = new DOMRect(200, 300, 600, 60);
const DOCKED = new DOMRect(600, 8, 400, 40);
const PART_WAY = new DOMRect(400, 150, 500, 50);

let slotTop = 300;
let midSlide = false;

beforeEach(() => {
  // mock-reason: jsdom lays nothing out, so this places the slot at slotTop and
  // the oval by whether it is docked, or part way there mid-slide.
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      if (this.dataset.docked === undefined)
        return new DOMRect(0, slotTop, 1000, 80);
      if (midSlide) return PART_WAY;
      return this.dataset.docked === 'true' ? DOCKED : IN_PAGE;
    },
  );
  setReducedMotion(false);
  // jsdom has no Web Animations.
  Element.prototype.animate = vi.fn(
    () =>
      // as-reason: the picker only cancels its slides.
      ({ cancel: () => (midSlide = false) }) as unknown as Animation,
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  slotTop = 300;
  midSlide = false;
});

const renderPicker = () =>
  render(
    <MemoryRouter>
      <RatingPicker picked onPick={() => {}} />
    </MemoryRouter>,
  );

const oval = () => screen.getByRole('navigation', { name: 'Your rating' });

function scrollSlotTo(top: number) {
  slotTop = top;
  fireEvent.scroll(window);
}

it('stays in the page until its slot passes the top of the screen', () => {
  // Given the picker in the page
  renderPicker();

  // When its slot scrolls right up to the top
  scrollSlotTo(0);

  // Then it is still in the page, and hasn't slid
  expect(oval()).toHaveAttribute('data-docked', 'false');
  expect(Element.prototype.animate).not.toHaveBeenCalled();
});

it('docks once its slot scrolls off the top, sliding by its right edge', () => {
  // Given the picker in the page
  renderPicker();

  // When its slot scrolls off the top
  scrollSlotTo(-1);

  // Then it docks, sliding from where it was
  expect(oval()).toHaveAttribute('data-docked', 'true');
  expect(Element.prototype.animate).toHaveBeenCalledExactlyOnceWith(
    [{ transform: 'translate(-200px, 292px)' }, { transform: 'none' }],
    { duration: 450, easing: 'cubic-bezier(0.3, 0, 0.2, 1)' },
  );
});

it('goes back into the page on scrolling up, sliding by its middle', () => {
  // Given a docked picker
  renderPicker();
  scrollSlotTo(-1);

  // When its slot scrolls back into view
  scrollSlotTo(300);

  // Then it is back in the page, sliding from the corner
  expect(oval()).toHaveAttribute('data-docked', 'false');
  expect(Element.prototype.animate).toHaveBeenLastCalledWith(
    [{ transform: 'translate(300px, -292px)' }, { transform: 'none' }],
    expect.anything(),
  );
});

it('turns back from where it is when the scroll reverses mid-slide', () => {
  // Given a picker part way through sliding to the corner
  renderPicker();
  scrollSlotTo(-1);
  midSlide = true;

  // When its slot scrolls back into view
  scrollSlotTo(300);

  // Then it slides from part way to its place in the page
  expect(Element.prototype.animate).toHaveBeenLastCalledWith(
    [{ transform: 'translate(150px, -150px)' }, { transform: 'none' }],
    expect.anything(),
  );
});

it('docks without sliding for someone who prefers reduced motion', () => {
  // Given reduced motion
  setReducedMotion(true);
  renderPicker();

  // When its slot scrolls off the top
  scrollSlotTo(-1);

  // Then it docks without a slide
  expect(oval()).toHaveAttribute('data-docked', 'true');
  expect(Element.prototype.animate).not.toHaveBeenCalled();
});

it('stops following the scroll once it is gone', () => {
  // Given a picker that has left the page
  renderPicker().unmount();
  const onError = vi.fn();
  window.addEventListener('error', onError);

  // When the page scrolls
  fireEvent.scroll(window);
  window.removeEventListener('error', onError);

  // Then nothing tries to measure it
  expect(onError).not.toHaveBeenCalled();
});

it('keeps keyboard focus on the picker when the rating is cleared', () => {
  // Given a picked rating
  renderPicker();

  // When it is cleared
  fireEvent.click(screen.getByRole('link', { name: 'Clear your rating' }));

  // Then the picker has focus
  expect(oval()).toHaveFocus();
});
