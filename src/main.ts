import { queueDirection, tick } from "./game/logic";
import { initialState, type Direction, type GameState } from "./game/state";
import { attachKeyboard } from "./input/keyboard";
import { attachTouch } from "./input/touch";
import { createRenderer } from "./render/canvas";
import { createHud } from "./render/hud";
import { loadHighscore, saveHighscore } from "./storage/highscore";
import "./style.css";

const canvas = document.querySelector<HTMLCanvasElement>("#board");
const stage = document.querySelector<HTMLElement>("#stage");
if (!canvas || !stage) throw new Error("Oyun alanı bulunamadı");

const renderer = createRenderer(canvas);
const hud = createHud();

let state: GameState = initialState();
let highscore = loadHighscore();
let lastFrame = 0;
let accumulator = 0;

function sync(): void {
  hud.update(state, highscore);
  renderer.render(state);
}

function commitHighscore(): void {
  if (state.score > highscore) {
    highscore = state.score;
    saveHighscore(highscore);
  }
}

function startGame(direction?: Direction): void {
  state = { ...initialState(), status: "running" };
  if (direction) state = queueDirection(state, direction);
  accumulator = 0;
  lastFrame = performance.now();
  sync();
}

function togglePause(): void {
  if (state.status === "running") {
    state = { ...state, status: "paused" };
  } else if (state.status === "paused") {
    state = { ...state, status: "running" };
    accumulator = 0;
    lastFrame = performance.now();
  }
  sync();
}

function handleDirection(direction: Direction): void {
  if (state.status === "idle" || state.status === "over") {
    startGame(direction);
    return;
  }
  if (state.status !== "running") return;
  state = queueDirection(state, direction);
}

function loop(now: number): void {
  requestAnimationFrame(loop);

  const delta = now - lastFrame;
  lastFrame = now;

  if (state.status !== "running") return;

  // Sekme arka plandayken biriken devasa süreyi kırp.
  accumulator += Math.min(delta, 250);

  let changed = false;
  while (accumulator >= state.tickMs && state.status === "running") {
    accumulator -= state.tickMs;
    state = tick(state);
    changed = true;
  }

  if (changed) {
    if (state.status === "over") commitHighscore();
    sync();
  }
}

attachKeyboard({
  onDirection: handleDirection,
  onTogglePause: togglePause,
  onRestart: () => startGame(),
});
attachTouch(stage, handleDirection);

document.querySelector("#btn-start")?.addEventListener("click", () => startGame());
document.querySelector("#btn-again")?.addEventListener("click", () => startGame());
document.querySelector("#btn-pause")?.addEventListener("click", togglePause);

window.addEventListener("resize", () => {
  renderer.resize();
  renderer.render(state);
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && state.status === "running") togglePause();
});

sync();
lastFrame = performance.now();
requestAnimationFrame(loop);
