import { useRef, useState } from 'react';
import { useCloseOnPressElsewhere } from './elements/useCloseOnPressElsewhere/useCloseOnPressElsewhere';
import { useCutShort } from './elements/useCutShort/useCutShort';
import './TitleName.css';

type TitleNameProps = {
  name: string;
};

export function TitleName({ name }: TitleNameProps) {
  const [showingFull, setShowingFull] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const closeFull = () => setShowingFull(false);
  const { heading, cutShort } = useCutShort(name, closeFull);
  useCloseOnPressElsewhere(showingFull, button, closeFull);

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
            onBlur={closeFull}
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
