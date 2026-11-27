import { createTimer } from "./timer";

// How often the display refreshes. Purely cosmetic: the time always comes from
// the core's End time, so a throttled tick in a background tab stays correct (ADR 0001).
const DISPLAY_TICK_MS = 250;

const timer = createTimer();

const phaseEl = document.getElementById("phase")!;
const remainingTimeEl = document.getElementById("remaining-time")!;
const startButton = document.getElementById("start") as HTMLButtonElement;

function render(): void {
  const now = Date.now();
  phaseEl.textContent = timer.phase;
  remainingTimeEl.textContent = timer.formattedRemainingTime(now);
  document.title = timer.tabTitle(now);
  startButton.hidden = timer.state !== "ready";
}

startButton.addEventListener("click", () => {
  timer.start(Date.now());
  render();
});

setInterval(render, DISPLAY_TICK_MS);

// Recompute immediately when the user comes back to the tab, so the display
// never shows a stale value while waiting for the next (throttled) tick.
document.addEventListener("visibilitychange", render);
window.addEventListener("focus", render);
window.addEventListener("pageshow", render);

render();
