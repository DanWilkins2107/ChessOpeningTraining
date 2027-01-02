import type { CSSProperties } from 'react';
import { MARK_EVERY_MS, MARK_START_MS } from '../../DailyTestSection.constants';

export const markDelay = (index: number) => {
  const delay = `${MARK_START_MS + index * MARK_EVERY_MS}ms`;
  // as-reason: CSSProperties doesn't know custom properties.
  return { '--mark-delay': delay } as CSSProperties;
};
