import { spawnFood } from "./food";
import { GRID_SIZE } from "./grid";

export type Point = { x: number; y: number };
export type Direction = "up" | "down" | "left" | "right";
export type Status = "idle" | "running" | "paused" | "over";

export type GameState = {
  snake: Point[]; // [0] = baş
  direction: Direction;
  pendingDirection: Direction | null;
  food: Point;
  score: number;
  status: Status;
  tickMs: number;
};

export const INITIAL_TICK_MS = 150;
export const MIN_TICK_MS = 70;
export const TICK_STEP_MS = 2;

/** Ortada, sağa doğru bakan 3 parçalık yılan. */
function initialSnake(): Point[] {
  const y = Math.floor(GRID_SIZE / 2);
  const x = Math.floor(GRID_SIZE / 2);
  return [
    { x, y },
    { x: x - 1, y },
    { x: x - 2, y },
  ];
}

export function initialState(rng: () => number = Math.random): GameState {
  const snake = initialSnake();
  return {
    snake,
    direction: "right",
    pendingDirection: null,
    food: spawnFood(snake, rng) ?? { x: 0, y: 0 },
    score: 0,
    status: "idle",
    tickMs: INITIAL_TICK_MS,
  };
}
