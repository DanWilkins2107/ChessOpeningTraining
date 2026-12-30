import { Link } from 'react-router-dom';
import { ErrorMessage } from '../../../../../../shared/ErrorMessage/ErrorMessage';
import { findMoveNode } from '../../../../../../shared/findMoveNode/findMoveNode';
import { MoveList } from '../../../../../../shared/MoveList/MoveList';
import { otherSide } from '../../../../../../shared/otherSide/otherSide';
import { PromptTitle } from '../../../../../../shared/PromptTitle/PromptTitle';
import { withPickedMoveTree } from '../../../../../../shared/withPickedMoveTree/withPickedMoveTree';
import { SIGN_UP_ROUTE_PATH } from '../../../../../(auth)/sign-up/router.constants';
import type { ReadyMadeMoveTree } from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import type { useWalkthrough } from '../../shared/useWalkthrough/useWalkthrough';
import { NextButton } from './elements/NextButton/NextButton';
import { treeOfLines } from './elements/treeOfLines/treeOfLines';
import './BuildPrompt.css';

type Walkthrough = ReturnType<typeof useWalkthrough>;

type BuildPromptProps = {
  tree: ReadyMadeMoveTree;
  walkthrough: Walkthrough;
  onNext: () => void;
};

export function BuildPrompt({ tree, walkthrough, onNext }: BuildPromptProps) {
  const { stage, playedWrongMove, moves, linesSoFar } = walkthrough;
  const { heading, detail } = titleFor(tree, walkthrough);
  return (
    <>
      <div className="build-prompt-title" role="status">
        <PromptTitle
          wrap
          side={stage === 'theirs' ? otherSide(tree.side) : tree.side}
          heading={heading}
          detail={detail}
        />
        {stage === 'yours' && (
          <span className="build-prompt-move">
            {`Play ${walkthrough.nextMove}.`}
          </span>
        )}
      </div>
      {playedWrongMove && (
        <ErrorMessage>Wrong move. Follow the arrow.</ErrorMessage>
      )}
      <div
        role="region"
        aria-label="Your move tree"
        tabIndex={0}
        className="build-prompt-tree"
      >
        <MoveList
          tree={treeOfLines(linesSoFar)}
          line={moves}
          startFen={tree.startFen}
        />
      </div>
      <NextButton walkthrough={walkthrough} onNext={onNext} />
      <Link
        to={withPickedMoveTree(SIGN_UP_ROUTE_PATH, tree)}
        className="build-prompt-skip"
      >
        Skip to sign up
      </Link>
    </>
  );
}

function titleFor(tree: ReadyMadeMoveTree, walkthrough: Walkthrough) {
  const { stage, atSplit, nextMove, linesSoFar, lineCount } = walkthrough;
  return {
    yours: { heading: tree.name, detail: reasonFor(tree, walkthrough) },
    theirs: {
      heading: tree.name,
      detail: atSplit
        ? `What if they play ${nextMove}?`
        : `They play ${nextMove}.`,
    },
    lineAdded: {
      heading: linesSoFar.length === 1 ? 'First line added' : 'Line added',
      detail: `${tree.name} · line ${linesSoFar.length} of ${lineCount}`,
    },
    ready: { heading: 'Your move tree is ready', detail: tree.name },
  }[stage];
}

function reasonFor(tree: ReadyMadeMoveTree, { moves, nextMove }: Walkthrough) {
  return (
    findMoveNode(tree.moves, [...moves, nextMove])?.comment ??
    'Follow the arrow.'
  );
}
