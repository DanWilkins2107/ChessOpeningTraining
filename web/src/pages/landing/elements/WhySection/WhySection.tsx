import type { ComponentType } from 'react';
import type { RatingLevel } from '../../router.constants';
import { FirstMovesDemo } from './elements/FirstMovesDemo';
import { LevelList } from './elements/LevelList';
import { OnePieceDemo } from './elements/OnePieceDemo';
import { RepertoireDemo } from './elements/RepertoireDemo';
import { TrapDemo } from './elements/TrapDemo';
import './WhySection.css';

type Why = { answer: string; body: string[]; Demo: ComponentType };

const GENERAL: Why = {
  answer: 'So your moves are there when you need them.',
  body: [
    'You choose the openings. We play the other side until you know your moves without thinking.',
    'What trips people up depends on their rating. Which one sounds like you?',
  ],
  Demo: LevelList,
};

const BY_LEVEL: Record<string, Why> = {
  '/new-to-chess': {
    answer: 'So your first moves aren’t a guess.',
    body: [
      'You’ve learned how the pieces move. Then a game starts, and nobody’s told you which one to move first.',
      'Start with one simple opening. We show you the moves, then play the other side while you practise them.',
    ],
    Demo: FirstMovesDemo,
  },
  '/under-800': {
    answer: 'So you get out of the opening in one piece.',
    body: [
      'You don’t need twenty openings. You need one, and its first few moves.',
      'Practise those until they’re automatic, and you’ll start each game with your pieces out and your king safe.',
    ],
    Demo: OnePieceDemo,
  },
  '/800-1500': {
    answer: 'So you stop losing to the same early traps.',
    body: [
      'You’ve met this one: the knight jumps to g5, you take back on d5, and the game is as good as over.',
      'Add the right reply once, then practise it until you play it without panicking.',
    ],
    Demo: TrapDemo,
  },
  '/1500-plus': {
    answer: 'So a big repertoire stays sharp.',
    body: [
      'Learning a new line is the easy part. Keeping the other forty fresh is the work.',
      'We bring back the moves you’ve been missing, so your time goes on the lines that need it.',
    ],
    Demo: RepertoireDemo,
  },
};

export function WhySection({ level }: { level?: RatingLevel }) {
  const { answer, body, Demo } = level ? BY_LEVEL[level.path] : GENERAL;
  return (
    <div className="why" key={level?.path} data-level={level?.path}>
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
  );
}
