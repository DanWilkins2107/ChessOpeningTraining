// Prototype only: a tree with comments on the main line and in sidelines.
import type { MoveNode } from '../../shared/MoveNode/MoveNode';

const line = (
  text: string,
  comments: Record<string, string> = {},
  tail: MoveNode[] = [],
) =>
  text
    .split(' ')
    .reduceRight<MoveNode[]>(
      (children, san) => [{ san, children, comment: comments[san] }],
      tail,
    );

const twoKnights = line(
  'Nf6 Ng5 d5 exd5',
  { Ng5: 'Goes straight for f7. Black has to give up a pawn to defend it.' },
  [
    ...line('Na5 Bb5+ c6', { Na5: 'The main move: hit the bishop first.' }),
    ...line('Nxd5 Nxf7', {
      Nxf7: 'The Fried Liver. The king gets dragged out to e6.',
    }),
  ],
);

export const protoTree: MoveNode[] = line(
  'e4 e5 Nf3 Nc6 Bc4',
  {
    Bc4: 'The Italian. The bishop eyes f7, the weakest square in Black’s camp.',
  },
  [
    ...line('Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3', {
      c3: 'Gets ready for d4.',
      'Bb4+':
        'The only good move. Anything else lets White keep both centre pawns.',
    }),
    ...twoKnights,
  ],
);
