import { createTimer } from "./timer";

const timer = createTimer();

const phaseEl = document.getElementById("phase")!;
const remainingTimeEl = document.getElementById("remaining-time")!;

function render(): void {
  const now = Date.now();
  phaseEl.textContent = timer.phase;
  remainingTimeEl.textContent = timer.formattedRemainingTime(now);
  document.title = timer.tabTitle(now);
}

render();
