import { useState } from 'react';
import { Button } from '../../../shared/Button/Button';
import { Side } from '../../../shared/Side/Side';
import { MiniBoard } from './MiniBoard';
import { LEVELS, TREES } from './trees';

type PickProps = {
  level: string;
  picked?: string;
  onNext: (tree: string) => void;
};

export function Pick({ level, picked, onNext }: PickProps) {
  const { trees, name } = LEVELS.find(({ id }) => id === level)!;
  const offered = trees.map((id) => TREES.find((tree) => tree.id === id)!);
  const [chosen, setChosen] = useState(
    offered.some(({ id }) => id === picked) ? picked : undefined,
  );
  return (
    <section>
      <h1>Pick your first move tree</h1>
      <p className="gs-lead">
        Good places to start if you&rsquo;re {name.toLowerCase()}. You can add
        more, or make your own, later.
      </p>
      {(['opening', 'endgame'] as const).map((kind) => (
        <fieldset key={kind}>
          <legend>{kind === 'opening' ? 'Openings' : 'Endgames'}</legend>
          <div className="gs-trees-grid">
            {offered
              .filter((tree) => tree.kind === kind)
              .map((tree) => (
                <label
                  key={tree.id}
                  className={
                    tree === offered[0] ? 'gs-tree gs-tree-lead' : 'gs-tree'
                  }
                >
                  <input
                    type="radio"
                    name="tree"
                    checked={chosen === tree.id}
                    onChange={() => setChosen(tree.id)}
                  />
                  <MiniBoard tree={tree} />
                  <span className="gs-tree-text">
                    {tree === offered[0] && (
                      <span className="gs-tree-tag">Good first pick</span>
                    )}
                    <strong>{tree.name}</strong>
                    <span className="gs-tree-side">
                      Play as {tree.side === Side.White ? 'White' : 'Black'}
                    </span>
                    <span className="gs-muted">{tree.blurb}</span>
                  </span>
                </label>
              ))}
          </div>
        </fieldset>
      ))}
      <div className="gs-next gs-next-pick">
        <Button disabled={!chosen} onClick={() => onNext(chosen!)}>
          Build it
        </Button>
      </div>
    </section>
  );
}
