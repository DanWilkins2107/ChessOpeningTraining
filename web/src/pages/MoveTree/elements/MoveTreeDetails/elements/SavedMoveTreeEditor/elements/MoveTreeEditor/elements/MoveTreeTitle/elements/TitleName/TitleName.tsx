import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './TitleName.css';

type TitleNameProps = {
  name: string;
};

export function TitleName({ name }: TitleNameProps) {
  const [cutShort, setCutShort] = useState(false);
  const [showingFull, setShowingFull] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const { scrollWidth, clientWidth } = heading.current!.firstElementChild!;
      const isCutShort = scrollWidth > clientWidth;
      setCutShort(isCutShort);
      if (!isCutShort) setShowingFull(false);
    };
    measure();
    window.addEventListener('resize', measure);
    // The web font can swap in after this renders, changing the name's width.
    document.fonts.addEventListener('loadingdone', measure);
    return () => {
      window.removeEventListener('resize', measure);
      document.fonts.removeEventListener('loadingdone', measure);
    };
  }, [name]);

  useEffect(() => {
    if (!showingFull) return;
    // On the document because Safari doesn't focus a clicked button, so the
    // button itself may get neither a blur nor an Escape.
    const onPointerDown = (event: PointerEvent) => {
      // The button's own click closes it.
      if (event.target !== button.current) setShowingFull(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowingFull(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [showingFull]);

  return (
    <>
      <h1 ref={heading} className="title-name">
        {cutShort ? (
          <button
            ref={button}
            type="button"
            className="title-name-text title-name-button"
            title={name}
            aria-expanded={showingFull}
            onClick={() => setShowingFull(!showingFull)}
            onBlur={() => setShowingFull(false)}
          >
            {name}
          </button>
        ) : (
          <span className="title-name-text">{name}</span>
        )}
      </h1>
      {showingFull && <p className="title-name-full">{name}</p>}
    </>
  );
}
