import { useEffect, useId, useRef, useState } from 'react';

export function useFolderReveal(hidden: boolean) {
  const childrenId = useId();
  const [expanded, setExpanded] = useState(false);
  const reveal = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!closing) return;
    // No transitions run with reduced motion. A reversal cancels the old ones.
    const transitions = reveal.current?.getAnimations?.() ?? [];
    let cancelled = false;
    void Promise.allSettled(
      transitions.map((transition) => transition.finished),
    ).then(() => {
      if (!cancelled) setClosing(false);
    });
    return () => {
      cancelled = true;
    };
  }, [closing]);

  function toggleExpanded() {
    setClosing(expanded);
    setExpanded(!expanded);
  }

  const showRows = !hidden && (expanded || closing);
  return {
    childrenId,
    reveal,
    expanded,
    setExpanded,
    toggleExpanded,
    showRows,
  };
}
