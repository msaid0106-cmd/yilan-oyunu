import { CANVAS_SIZE, CELL_SIZE, GRID_SIZE } from "../game/grid";
import type { GameState, Point } from "../game/state";

const COLORS = {
  background: "#0f1720",
  gridLine: "#16212c",
  snakeHead: "#7ee787",
  snakeBody: "#3fb950",
  food: "#f0883e",
};

function getContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D bağlamı alınamadı");
  return ctx;
}

export function createRenderer(canvas: HTMLCanvasElement) {
  const ctx = getContext(canvas);

  /** Ekran yoğunluğuna göre canvas tamponunu ölçekler. */
  function resize(): void {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = CANVAS_SIZE * dpr;
    canvas.height = CANVAS_SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawCell(point: Point, color: string, inset = 1): void {
    ctx.fillStyle = color;
    ctx.fillRect(
      point.x * CELL_SIZE + inset,
      point.y * CELL_SIZE + inset,
      CELL_SIZE - inset * 2,
      CELL_SIZE - inset * 2,
    );
  }

  function drawGrid(): void {
    ctx.strokeStyle = COLORS.gridLine;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 1; i < GRID_SIZE; i++) {
      const p = i * CELL_SIZE + 0.5;
      ctx.moveTo(p, 0);
      ctx.lineTo(p, CANVAS_SIZE);
      ctx.moveTo(0, p);
      ctx.lineTo(CANVAS_SIZE, p);
    }
    ctx.stroke();
  }

  function render(state: GameState): void {
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    drawGrid();

    drawCell(state.food, COLORS.food, 3);

    state.snake.forEach((segment, index) => {
      drawCell(segment, index === 0 ? COLORS.snakeHead : COLORS.snakeBody);
    });
  }

  resize();
  return { render, resize };
}

export type Renderer = ReturnType<typeof createRenderer>;
