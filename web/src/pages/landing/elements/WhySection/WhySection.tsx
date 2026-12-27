import type { ComponentType } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { RatingLevel } from '../../router.constants';
import { Backdrop } from './elements/Backdrop';
import { ClimbDemo } from './elements/ClimbDemo';
import { LevelList } from './elements/LevelList';
import { OnePieceDemo } from './elements/OnePieceDemo';
import { PatternsDemo } from './elements/PatternsDemo';
import { RepertoireDemo } from './elements/RepertoireDemo';
import { TrapDemo } from './elements/TrapDemo';
import { TreeDemo } from './elements/TreeDemo';
import './WhySection.css';

type Why = {
  question?: string;
  answer?: string;
  body: string[];
  Demo?: ComponentType;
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
  '/new-to-chess': {
    question: 'Why use ChessTrees?',
    body: [
      'Chess has a lot to learn. Playing games is good practice, but sometimes you need more focused training.',
      'Using ChessTrees, you’ll be able to learn the patterns that make chess easier to understand, and develop your skills over time.',
    ],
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

// Prototype only: ?option= swaps what sits beside the New to Chess prose.
const NEW_TO_CHESS_OPTIONS: Record<string, ComponentType> = {
  patterns: PatternsDemo,
  tree: TreeDemo,
  climb: ClimbDemo,
  background: Backdrop,
};

export function WhySection({ level }: { level?: RatingLevel }) {
  const [params] = useSearchParams();
  const {
    question = 'Why should you use Chess Opening Training?',
    answer,
    body,
    Demo: LevelDemo,
  } = level ? BY_LEVEL[level.path] : GENERAL;
  const Demo =
    level?.path === '/new-to-chess'
      ? NEW_TO_CHESS_OPTIONS[params.get('option') ?? 'patterns']
      : LevelDemo;
  return (
    <div className="why" key={level?.path} data-prose={!Demo}>
      <div className="why-text">
        <h2>
          {answer ? (
            <>
              <span>{question}</span> {answer}
            </>
          ) : (
            question
          )}
        </h2>
        {body.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      {Demo && <Demo />}
    </div>
  );
}
