export type DailyTestState =
  | { status: 'not-started' }
  | { status: 'in-progress'; linesDone: number }
  | { status: 'done'; score: number };
