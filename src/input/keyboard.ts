import type { Direction } from "../game/state";

export type InputHandlers = {
  onDirection: (direction: Direction) => void;
  onTogglePause: () => void;
  onRestart: () => void;
};

const KEY_MAP: Record<string, Direction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  w: "up",
  s: "down",
  a: "left",
  d: "right",
};

export function attachKeyboard(handlers: InputHandlers): () => void {
  function onKeyDown(event: KeyboardEvent): void {
    if (event.repeat) return;

    const direction = KEY_MAP[event.key] ?? KEY_MAP[event.key.toLowerCase()];
    if (direction) {
      event.preventDefault();
      handlers.onDirection(direction);
      return;
    }

    if (event.code === "Space") {
      event.preventDefault();
      handlers.onTogglePause();
      return;
    }

    if (event.key.toLowerCase() === "r") {
      event.preventDefault();
      handlers.onRestart();
    }
  }

  window.addEventListener("keydown", onKeyDown);
  return () => window.removeEventListener("keydown", onKeyDown);
}
