import type { ComponentType } from 'react';
import type { RatingLevel } from '../../router.constants';
import { OnePieceDemo } from './elements/OnePieceDemo';
import { RememberDemo } from './elements/RememberDemo';
import { RepertoireDemo } from './elements/RepertoireDemo';
import { TrapDemo } from './elements/TrapDemo';
import './WhySection.css';

// `theme` names a [data-why-theme] block in theme.css, which sets the band's
// background, text and accent colours. Leave it out for the plain page colours.
type Why = {
  answer: string;
  body: string[];
  Demo: ComponentType;
  theme?: string;
};

const GENERAL: Why = {
  answer: 'So you remember what you learn.',
  body: [
    'You read the book, you watch the video, and a month later most of it’s gone.',
    'Practise it here instead. The moves you miss come back more often, so you’ll know them when you’re sat at the board.',
  ],
  Demo: RememberDemo,
  theme: 'general',
};

const BY_LEVEL: Record<string, Why> = {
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
  // A rating without its own version yet shows the general one.
  const { answer, body, Demo, theme } =
    (level && BY_LEVEL[level.path]) || GENERAL;
  return (
    <div className="why-band" data-why-theme={theme}>
      <div className="why" key={level?.path}>
        <div className="why-text">
          <h2>
            <span>Why should you use ChessTrees?</span> {answer}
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
