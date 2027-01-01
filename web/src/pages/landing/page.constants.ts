import type { ComponentType } from 'react';
import { Why800To1500 } from './elements/Why800To1500/Why800To1500';
import { WhyNewToChess } from './elements/WhyNewToChess/WhyNewToChess';
import { WhyUnder800 } from './elements/WhyUnder800/WhyUnder800';

export const WHY_SECTIONS: Partial<Record<string, ComponentType>> = {
  '/new-to-chess': WhyNewToChess,
  '/under-800': WhyUnder800,
  '/800-1500': Why800To1500,
};
