import type { CSSProperties } from 'react';
import { DAILY_TEST_CARD_HEADING } from '../../../../shared/DailyTestCard/DailyTestCard.constants';
import { HomeCard } from '../../../../shared/HomeCard/HomeCard';
import { HomeCardFrame } from '../../../../shared/HomeCardFrame/HomeCardFrame';
import rook from '../../../../shared/pieces/bR.svg';
import { Skeleton } from '../../../../shared/Skeleton/Skeleton';
import { TRAIN_CHOOSE_ROUTE_PATH } from '../../../train-choose/router.constants';
import { TRAIN_SESSION_ROUTE_PATH } from '../../../train-session/router.constants';
import { dayLabels } from '../TrainingDashboard/elements/BarChart/elements/dayLabels/dayLabels';
import './TrainingLoading.css';

const share = (value: number) => ({ '--share': value }) as CSSProperties;

const DAYS_AGO = [6, 5, 4, 3, 2, 1, 0];
const GRID = [0, 0.25, 0.5, 0.75, 1];

function DailyTestLoading() {
  return (
    <div className="daily-test-waiting">
      <HomeCardFrame
        tone="ink"
        heading={DAILY_TEST_CARD_HEADING}
        watermark={
          <img src={rook} alt="" className="home-card-piece home-card-rook" />
        }
      >
        <p className="home-card-stat">
          <Skeleton
            tone="onColour"
            className="training-loading-text training-loading-status"
          />
        </p>
        <div className="home-card-actions">
          <Skeleton tone="onColour" className="training-loading-button" />
        </div>
      </HomeCardFrame>
    </div>
  );
}

function ChartLoading({ title, unit }: { title: string; unit?: string }) {
  return (
    <figure className="bar-chart">
      <figcaption className="bar-chart-title">
        {title} <span className="bar-chart-range">Last 7 days</span>
      </figcaption>
      <div className="bar-chart-plot">
        {GRID.map((line) => (
          <div key={line} className="bar-chart-tick" style={share(line)}>
            {unit && (
              <span className="bar-chart-tick-label">
                {line * 100}
                {unit}
              </span>
            )}
          </div>
        ))}
        <div className="bar-chart-bars">
          {DAYS_AGO.map((daysAgo) => {
            const day = dayLabels(daysAgo);
            return (
              <div key={day.long} className="bar-chart-column">
                <span className="bar-chart-day">{day.short}</span>
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
}

const STATS = [
  'Moves trained',
  'Move accuracy',
  'Training streak',
  'Average score',
  'Tests completed',
];

export function TrainingLoading() {
  return (
    <div
      role="status"
      aria-label="Loading training"
      className="training-loading"
    >
      <DailyTestLoading />
      <HomeCard
        tone="accent"
        piece="knight"
        heading="Train"
        stats={[
          <Skeleton
            key="moves"
            tone="onColour"
            className="training-loading-text training-loading-moves"
          />,
        ]}
        action={{ to: TRAIN_CHOOSE_ROUTE_PATH, label: 'Choose what to train' }}
        secondaryAction={{
          to: TRAIN_SESSION_ROUTE_PATH,
          label: 'Train everything',
        }}
      />
      <div className="training-charts">
        <ChartLoading title="Moves trained" />
        <ChartLoading title="Daily test score" unit="%" />
      </div>
      <dl className="training-stats">
        {STATS.map((label) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <Skeleton className="training-loading-number" />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
