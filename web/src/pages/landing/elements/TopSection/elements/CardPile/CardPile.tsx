import { Board } from '../../../../../../elements/Board/Board';
import { CARDS } from './elements/cards/cards.constants';
import { useAnswerCardsInTurn } from './elements/useAnswerCardsInTurn/useAnswerCardsInTurn';
import { usePiecesReady } from './elements/usePiecesReady/usePiecesReady';
import './CardPile.css';

export function CardPile() {
  const piecesReady = usePiecesReady();
  const { turn, answered } = useAnswerCardsInTurn(piecesReady);

  return (
    // Decorative, so screen readers and the tab key skip it.
    <div className="card-pile" data-ready={piecesReady} inert>
      {CARDS.map((card, index) => {
        const depth = (index + turn * (CARDS.length - 1)) % CARDS.length;
        const tucked = turn > 0 && depth === CARDS.length - 1;
        // A card keeps its answer while it moves to the back.
        const showAnswer = tucked || (depth === 0 && answered);
        return (
          <div
            key={index}
            className="card-pile-card"
            data-depth={depth}
            data-tucked={tucked}
          >
            <Board
              position={showAnswer ? card.answeredPosition : card.askedPosition}
              orientation={card.side}
              animatePieces
              showMoveHints={false}
            />
            <p className="card-pile-question">
              {card.question}
              <span className="card-pile-tick" data-shown={showAnswer}>
                ✓
              </span>
            </p>
          </div>
        );
      })}
    </div>
  );
}
