import type { Direction, Point } from "./state";

export const GRID_SIZE = 20;
export const CELL_SIZE = 20;
export const CANVAS_SIZE = GRID_SIZE * CELL_SIZE;

const VECTORS: Record<Direction, Point> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export function move(point: Point, direction: Direction): Point {
  const v = VECTORS[direction];
  return { x: point.x + v.x, y: point.y + v.y };
}

export function isOutside(point: Point): boolean {
  return point.x < 0 || point.y < 0 || point.x >= GRID_SIZE || point.y >= GRID_SIZE;
}

export function samePoint(a: Point, b: Point): boolean {
  return a.x === b.x && a.y === b.y;
}

export function contains(points: readonly Point[], target: Point): boolean {
  return points.some((p) => samePoint(p, target));
}

/** 180° dönüş yasak. */
export function isOpposite(a: Direction, b: Direction): boolean {
  return VECTORS[a].x + VECTORS[b].x === 0 && VECTORS[a].y + VECTORS[b].y === 0;
}

export function cellIndex(point: Point): number {
  return point.y * GRID_SIZE + point.x;
}

export function indexToCell(index: number): Point {
  return { x: index % GRID_SIZE, y: Math.floor(index / GRID_SIZE) };
}
