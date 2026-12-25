export type DailyTestState =
  | { status: 'not_started' }
  | { status: 'in_progress'; linesDone: number }
  | { status: 'done'; score: number };
