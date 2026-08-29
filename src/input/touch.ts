import type { Direction } from "../game/state";

const MIN_SWIPE_PX = 24;

/** Ekranda swipe ile yön girişi. */
export function attachTouch(
  target: HTMLElement,
  onDirection: (direction: Direction) => void,
): () => void {
  let startX = 0;
  let startY = 0;
  let tracking = false;

  function onTouchStart(event: TouchEvent): void {
    const touch = event.changedTouches[0];
    if (!touch) return;
    startX = touch.clientX;
    startY = touch.clientY;
    tracking = true;
  }

  function onTouchMove(event: TouchEvent): void {
    // Swipe sırasında sayfanın kaymasını engelle.
    if (tracking) event.preventDefault();
  }

  function onTouchEnd(event: TouchEvent): void {
    if (!tracking) return;
    tracking = false;

    const touch = event.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (Math.abs(dx) < MIN_SWIPE_PX && Math.abs(dy) < MIN_SWIPE_PX) return;

    if (Math.abs(dx) > Math.abs(dy)) {
      onDirection(dx > 0 ? "right" : "left");
    } else {
      onDirection(dy > 0 ? "down" : "up");
    }
  }

  target.addEventListener("touchstart", onTouchStart, { passive: true });
  target.addEventListener("touchmove", onTouchMove, { passive: false });
  target.addEventListener("touchend", onTouchEnd);

  return () => {
    target.removeEventListener("touchstart", onTouchStart);
    target.removeEventListener("touchmove", onTouchMove);
    target.removeEventListener("touchend", onTouchEnd);
  };
}
