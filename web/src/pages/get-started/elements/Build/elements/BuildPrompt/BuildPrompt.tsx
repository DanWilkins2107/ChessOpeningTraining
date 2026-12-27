import { Link } from 'react-router-dom';
import { ErrorMessage } from '../../../../../../shared/ErrorMessage/ErrorMessage';
import { findMoveNode } from '../../../../../../shared/findMoveNode/findMoveNode';
import { MoveList } from '../../../../../../shared/MoveList/MoveList';
import { otherSide } from '../../../../../../shared/otherSide/otherSide';
import { PromptTitle } from '../../../../../../shared/PromptTitle/PromptTitle';
import { SIGN_UP_ROUTE_PATH } from '../../../../../(auth)/sign-up/router.constants';
import type { ReadyMadeMoveTree } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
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
  const { stage, wrong, moves, linesSoFar, lineCount } = walkthrough;
  return (
    <>
      <div className="build-prompt-title" role="status">
        <PromptTitle
          wrap
          side={stage === 'theirs' ? otherSide(tree.side) : tree.side}
          heading={headingFor(tree, walkthrough)}
          detail={
            lineCount > 1
              ? `${tree.name} · line ${linesSoFar.length} of ${lineCount}`
              : tree.name
          }
        />
      </div>
      {wrong && <ErrorMessage>Not that one. Follow the arrow.</ErrorMessage>}
      <div
        role="region"
        aria-label="Your move tree"
        tabIndex={0}
        className="build-prompt-tree"
        data-wrong={wrong}
      >
        <MoveList
          tree={treeOfLines(linesSoFar)}
          line={moves}
          startFen={tree.startFen}
        />
      </div>
      <NextButton walkthrough={walkthrough} onNext={onNext} />
      <Link to={SIGN_UP_ROUTE_PATH} className="build-prompt-skip">
        Skip to sign up
      </Link>
    </>
  );
}

function headingFor(tree: ReadyMadeMoveTree, walkthrough: Walkthrough) {
  const { stage, splitting, next, linesSoFar } = walkthrough;
  return {
    yours: reasonFor(tree, walkthrough),
    theirs: splitting ? `What if they play ${next}?` : `They play ${next}`,
    lineAdded: linesSoFar.length === 1 ? 'First line added' : 'Line added',
    ready: 'Your move tree is ready',
  }[stage];
}

function reasonFor(tree: ReadyMadeMoveTree, { moves, next }: Walkthrough) {
  const reason = findMoveNode(tree.moves, [...moves, next])?.comment;
  return reason?.replace(/\.$/, '') ?? 'Follow the arrow';
}
