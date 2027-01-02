import { useEffect, useEffectEvent } from 'react';

export function useOnRemoved(onRemoved: () => void) {
  const handleRemoved = useEffectEvent(onRemoved);

  useEffect(
    () => () => handleRemoved(),
    // Stryker disable next-line ArrayDeclaration: any constant dependency runs this once.
    [],
  );
}
