import type { GameState, Status } from "../game/state";

type Elements = {
  score: HTMLElement;
  startHighscore: HTMLElement;
  overScore: HTMLElement;
  overHighscore: HTMLElement;
  screens: Record<Exclude<Status, "paused">, HTMLElement>;
  pauseBadge: HTMLElement;
  pauseButton: HTMLElement;
};

function required<T extends HTMLElement>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`Öğe bulunamadı: ${selector}`);
  return el;
}

export function createHud() {
  const elements: Elements = {
    score: required("#score"),
    startHighscore: required("#start-highscore"),
    overScore: required("#over-score"),
    overHighscore: required("#over-highscore"),
    screens: {
      idle: required("#screen-start"),
      running: required("#screen-game"),
      over: required("#screen-over"),
    },
    pauseBadge: required("#pause-badge"),
    pauseButton: required("#btn-pause"),
  };

  function showScreen(status: Status): void {
    const active: Exclude<Status, "paused"> = status === "paused" ? "running" : status;
    for (const [name, el] of Object.entries(elements.screens)) {
      el.classList.toggle("is-hidden", name !== active);
    }
    elements.pauseBadge.classList.toggle("is-hidden", status !== "paused");
    elements.pauseButton.textContent = status === "paused" ? "Devam" : "Duraklat";
  }

  function update(state: GameState, highscore: number): void {
    elements.score.textContent = String(state.score);
    elements.startHighscore.textContent = String(highscore);
    elements.overScore.textContent = String(state.score);
    elements.overHighscore.textContent = String(highscore);
    showScreen(state.status);
  }

  return { update };
}

export type Hud = ReturnType<typeof createHud>;
