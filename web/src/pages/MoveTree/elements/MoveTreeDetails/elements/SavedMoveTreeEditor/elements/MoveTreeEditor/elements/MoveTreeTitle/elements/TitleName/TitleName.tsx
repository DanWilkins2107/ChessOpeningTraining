import { useRef, useState } from 'react';
import { useCloseOnEscapeOrPressElsewhere } from './elements/useCloseOnEscapeOrPressElsewhere/useCloseOnEscapeOrPressElsewhere';
import { useIsNameCutShort } from './elements/useIsNameCutShort/useIsNameCutShort';
import './TitleName.css';

type TitleNameProps = {
  name: string;
};

export function TitleName({ name }: TitleNameProps) {
  const [showingFull, setShowingFull] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const hideFullName = () => setShowingFull(false);
  const { heading, cutShort } = useIsNameCutShort(name, hideFullName);
  useCloseOnEscapeOrPressElsewhere(showingFull, button, hideFullName);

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
            onBlur={hideFullName}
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
