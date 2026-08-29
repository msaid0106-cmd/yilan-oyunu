import { spawnFood } from "./food";
import { contains, isOpposite, isOutside, move, samePoint } from "./grid";
import {
  MIN_TICK_MS,
  TICK_STEP_MS,
  type Direction,
  type GameState,
  type Point,
} from "./state";

/**
 * Yön girişini kuyruğa alır. Tek tick'te çift dönüş olmaması için
 * mevcut yöne göre değerlendirilir, tick anında işlenir.
 */
export function queueDirection(state: GameState, direction: Direction): GameState {
  if (direction === state.direction) return state;
  if (isOpposite(state.direction, direction)) return state;
  return { ...state, pendingDirection: direction };
}

/** Saf fonksiyon: state alır, yeni state döner. DOM yok. */
export function tick(state: GameState, rng: () => number = Math.random): GameState {
  if (state.status !== "running") return state;

  const direction = state.pendingDirection ?? state.direction;
  const head = state.snake[0];
  if (!head) return state;

  const nextHead = move(head, direction);

  if (isOutside(nextHead)) {
    return { ...state, direction, pendingDirection: null, status: "over" };
  }

  const ate = samePoint(nextHead, state.food);
  // Yem yenmediyse kuyruk ilerleyeceği için son parça çarpışmaya sayılmaz.
  const body = ate ? state.snake : state.snake.slice(0, -1);
  if (contains(body, nextHead)) {
    return { ...state, direction, pendingDirection: null, status: "over" };
  }

  const snake: Point[] = [nextHead, ...body];

  if (!ate) {
    return { ...state, snake, direction, pendingDirection: null };
  }

  const food = spawnFood(snake, rng);
  return {
    ...state,
    snake,
    direction,
    pendingDirection: null,
    food: food ?? state.food,
    score: state.score + 1,
    tickMs: Math.max(MIN_TICK_MS, state.tickMs - TICK_STEP_MS),
    status: food === null ? "over" : "running",
  };
}
