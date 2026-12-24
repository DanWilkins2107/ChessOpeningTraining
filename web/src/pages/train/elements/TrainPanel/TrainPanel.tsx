import { Link } from 'react-router-dom';
import knight from '../../../../shared/pieces/bN.svg';
import { HomeCardFrame } from '../../../repertoire/elements/HomeCards/shared/HomeCardFrame/HomeCardFrame';
import {
  TRAIN_CHOOSE_ROUTE_PATH,
  TRAIN_SESSION_ROUTE_PATH,
} from '../../router.constants';
import './TrainPanel.css';

type TrainPanelProps = { movesToday: number; streak: number };

export function TrainPanel({ movesToday, streak }: TrainPanelProps) {
  return (
    <HomeCardFrame
      tone="accent"
      heading="Train"
      watermark={<img src={knight} alt="" className="home-card-piece" />}
    >
      <p className="home-card-stat">{movesToday} moves trained today</p>
      <div className="train-panel-actions">
        <Link to={TRAIN_SESSION_ROUTE_PATH} className="home-card-action">
          Train everything
        </Link>
        <Link to={TRAIN_CHOOSE_ROUTE_PATH} className="train-link">
          Choose what to train
        </Link>
      </div>
      <p className="train-panel-streak">
        <span className="train-panel-streak-count">{streak}</span> day streak
      </p>
    </HomeCardFrame>
  );
}
