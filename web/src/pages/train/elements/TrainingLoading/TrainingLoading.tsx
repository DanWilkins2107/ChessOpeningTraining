import { useQueryClient } from '@tanstack/react-query';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { DAILY_TEST_CARD_HEADING } from '../../../../shared/DailyTestCard/DailyTestCard.constants';
import { DAILY_TEST_QUERY_KEY } from '../../../../shared/dailyTestQuery/dailyTestQuery.constants';
import type { DailyTestState } from '../../../../shared/DailyTestState/DailyTestState';
import { HomeCard } from '../../../../shared/HomeCard/HomeCard';
import { HomeCardFrame } from '../../../../shared/HomeCardFrame/HomeCardFrame';
import { localDay } from '../../../../shared/localDay/localDay';
import rook from '../../../../shared/pieces/bR.svg';
import { Skeleton } from '../../../../shared/Skeleton/Skeleton';
import { DAILY_TEST_ROUTE_PATH } from '../../../daily-test/router.constants';
import { TRAIN_CHOOSE_ROUTE_PATH } from '../../../train-choose/router.constants';
import { TRAIN_SESSION_ROUTE_PATH } from '../../../train-session/router.constants';
import { dayLabels } from '../TrainingDashboard/elements/BarChart/elements/dayLabels/dayLabels';
import { rememberedDailyTest } from '../rememberedDailyTest/rememberedDailyTest';
import './TrainingLoading.css';

const share = (value: number) => ({ '--share': value }) as CSSProperties;

const BARS = [0.45, 0.7, 0.35, 0.6, 0.8, 0.5, 0.65];
const GRID = [0, 0.25, 0.5, 0.75, 1];

function DailyTestLoading({ status }: { status: DailyTestState['status'] }) {
  if (status === 'done')
    return (
      <section className="daily-test-done">
        <h2>{DAILY_TEST_CARD_HEADING}</h2>
        <p>
          <Skeleton
            tone="onColour"
            className="training-loading-text training-loading-score"
          />
        </p>
        <Link to={DAILY_TEST_ROUTE_PATH}>View result</Link>
      </section>
    );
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
        {status === 'in_progress' && (
          <Skeleton tone="onColour" className="training-loading-progress" />
        )}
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
          {BARS.map((bar, i) => {
            const day = dayLabels(BARS.length - 1 - i);
            return (
              <div key={day.long} className="bar-chart-column">
                <div className="training-loading-bar" style={share(bar)}>
                  <Skeleton className="training-loading-bar-fill" />
                </div>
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
  const today = localDay(new Date());
  const cached = useQueryClient()
    .getQueriesData<DailyTestState>({ queryKey: [DAILY_TEST_QUERY_KEY] })
    .find(([key, data]) => key[2] === today && data)?.[1];

  return (
    <div
      role="status"
      aria-label="Loading training"
      className="training-loading"
    >
      <DailyTestLoading status={cached?.status ?? rememberedDailyTest()} />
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
