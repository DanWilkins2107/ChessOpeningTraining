import { useEffect, useRef, useState } from 'react';
import './TitleName.css';

type TitleNameProps = {
  name: string;
};

export function TitleName({ name }: TitleNameProps) {
  const [showingFull, setShowingFull] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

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
      <h1 className="title-name">
        <button
          ref={button}
          type="button"
          className="title-name-button"
          title={name}
          aria-expanded={showingFull}
          onClick={(event) => {
            const { scrollWidth, clientWidth } = event.currentTarget;
            setShowingFull(!showingFull && scrollWidth > clientWidth);
          }}
          onBlur={() => setShowingFull(false)}
        >
          {name}
        </button>
      </h1>
      {showingFull && <p className="title-name-full">{name}</p>}
    </>
  );
}
