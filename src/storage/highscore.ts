const KEY = "snake:highscore";

export function loadHighscore(): number {
  try {
    const raw = localStorage.getItem(KEY);
    const value = Number(raw);
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  } catch {
    return 0;
  }
}

export function saveHighscore(score: number): void {
  try {
    localStorage.setItem(KEY, String(score));
  } catch {
    // Gizli sekme / kota hatası: skor kaydedilmezse oyun yine de sürer.
  }
}
