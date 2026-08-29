import { cellIndex, GRID_SIZE, indexToCell } from "./grid";
import type { Point } from "./state";

/**
 * Yılanın üzerinde olmayan rastgele boş hücreye yem doğurur.
 * Boş hücre kalmadıysa null döner (oyun kazanıldı).
 */
export function spawnFood(
  snake: readonly Point[],
  rng: () => number = Math.random,
): Point | null {
  const occupied = new Set(snake.map(cellIndex));
  const free: number[] = [];
  for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
    if (!occupied.has(i)) free.push(i);
  }
  if (free.length === 0) return null;
  const picked = free[Math.floor(rng() * free.length)];
  return picked === undefined ? null : indexToCell(picked);
}
