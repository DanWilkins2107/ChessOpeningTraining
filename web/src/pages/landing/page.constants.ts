import type { ComponentType } from 'react';
import { Why800To1500 } from './elements/Why800To1500/Why800To1500';
import { Why1500Plus } from './elements/Why1500Plus/Why1500Plus';
import { WhyNewToChess } from './elements/WhyNewToChess/WhyNewToChess';
import { WhyUnder800 } from './elements/WhyUnder800/WhyUnder800';

export const WHY_SECTIONS: Partial<Record<string, ComponentType>> = {
  '/new-to-chess': WhyNewToChess,
  '/under-800': WhyUnder800,
  '/800-1500': Why800To1500,
  '/1500-plus': Why1500Plus,
};
