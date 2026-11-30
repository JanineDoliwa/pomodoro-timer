import { createTimer, type State } from "./timer";

// How often the display refreshes. Purely cosmetic: the time always comes from
// the core's End time, so a throttled refresh in a background tab stays correct (ADR 0001).
const DISPLAY_REFRESH_MS = 250;

const timer = createTimer();

const phaseEl = document.getElementById("phase")!;
const remainingTimeEl = document.getElementById("remaining-time")!;

// Each button: the states it is offered in, and what it does to the core.
const buttons: { id: string; shownWhen: readonly State[]; action: (now: number) => void }[] = [
  { id: "start", shownWhen: ["ready"], action: (now) => timer.start(now) },
  { id: "pause", shownWhen: ["running"], action: (now) => timer.pause(now) },
  { id: "resume", shownWhen: ["paused"], action: (now) => timer.resume(now) },
  { id: "reset", shownWhen: ["ready", "running", "paused"], action: () => timer.reset() },
];
const wiredButtons = buttons.map((button) => ({
  ...button,
  el: document.getElementById(button.id) as HTMLButtonElement,
}));

function render(): void {
  const now = Date.now();
  phaseEl.textContent = timer.phase;
  remainingTimeEl.textContent = timer.formattedRemainingTime(now);
  document.title = timer.tabTitle(now);
  for (const { el, shownWhen } of wiredButtons) {
    el.hidden = !shownWhen.includes(timer.state);
  }
}

for (const { el, action } of wiredButtons) {
  el.addEventListener("click", () => {
    action(Date.now());
    render();
  });
}

setInterval(render, DISPLAY_REFRESH_MS);

// Recompute immediately when the user comes back to the tab, so the display
// never shows a stale value while waiting for the next (throttled) refresh.
document.addEventListener("visibilitychange", render);
window.addEventListener("focus", render);
window.addEventListener("pageshow", render);

render();
