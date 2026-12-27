import type { ComponentType } from 'react';
import type { RatingLevel } from '../../router.constants';
import { ForgetDemo } from './elements/ForgetDemo';
import { LevelList } from './elements/LevelList';
import { QueenAttackDemo } from './elements/QueenAttackDemo';
import { RepertoireDemo } from './elements/RepertoireDemo';
import { TrapDemo } from './elements/TrapDemo';
import './WhySection.css';

// `theme` names a [data-why-theme] block in theme.css.
type Why = {
  answer: string;
  body: string[];
  Demo: ComponentType;
  theme?: string;
};

const GENERAL: Why = {
  answer: 'So your moves are there when you need them.',
  body: [
    'You choose the openings. We play the other side until you know your moves without thinking.',
    'What trips people up depends on their rating. Which one sounds like you?',
  ],
  Demo: LevelList,
};

const BY_LEVEL: Record<string, Why> = {
  '/under-800': {
    answer: 'So the early queen attack stops working on you.',
    body: [
      'Their queen’s out on move two, the bishop follows, and you’re checkmated before you’ve got going.',
      'It only takes three good replies. Practise them here until they’re automatic, and you get out of the opening with the better game.',
    ],
    Demo: QueenAttackDemo,
    theme: 'under-800',
  },
  '/800-1200': {
    answer: 'So you stop losing to the same early traps.',
    body: [
      'You’ve met this one: the knight jumps to g5, you take back on d5, and the game is as good as over.',
      'Add the right reply once, then practise it until you play it without panicking.',
    ],
    Demo: TrapDemo,
  },
  '/1200-1700': {
    answer: 'So you still know your lines mid-game.',
    body: [
      'You’ve watched the video and you’ve read the course. Then it’s move five, the clock’s running, and it’s gone.',
      'Here you play your lines from memory instead of reading them. The moves you miss come back more often.',
    ],
    Demo: ForgetDemo,
  },
  '/1700-plus': {
    answer: 'So a big repertoire stays sharp.',
    body: [
      'Learning a new line is the easy part. Keeping the other forty fresh is the work.',
      'We bring back the moves you’ve been missing, so your time goes on the lines that need it.',
    ],
    Demo: RepertoireDemo,
  },
};

export function WhySection({ level }: { level?: RatingLevel }) {
  const { answer, body, Demo, theme } = level ? BY_LEVEL[level.path] : GENERAL;
  return (
    <div className="why-band" data-why-theme={theme}>
      <div className="why" key={level?.path}>
        <div className="why-text">
          <h2>
            <span>Why should you use Chess Opening Training?</span> {answer}
          </h2>
          {body.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <Demo />
      </div>
    </div>
  );
}
