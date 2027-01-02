import { useEffectEvent, useLayoutEffect, useRef, useState } from 'react';

export function useIsNameCutShort(name: string, onFits: () => void) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [cutShort, setCutShort] = useState(false);
  const handleFits = useEffectEvent(onFits);

  // Measured before paint, so a long name never shows without its button.
  useLayoutEffect(() => {
    const measure = () => {
      const { scrollWidth, clientWidth } = heading.current!.firstElementChild!;
      const isCutShort = scrollWidth > clientWidth;
      setCutShort(isCutShort);
      if (!isCutShort) handleFits();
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

  return { heading, cutShort };
}
