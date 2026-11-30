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

// The single fallback timer that checks the End time (ADR 0001). It is not chained: it is set for the
// End time and replaced or cleared whenever an action changes the End time. Only if it fires a moment
// before the End time (timers are not exact) is it set once more for the rest.
let endTimeCheck: ReturnType<typeof setTimeout> | undefined;

function scheduleEndTimeCheck(): void {
  clearTimeout(endTimeCheck);
  endTimeCheck = undefined;
  if (timer.endTime === undefined) return;
  endTimeCheck = setTimeout(() => {
    update();
    scheduleEndTimeCheck();
  }, timer.endTime - Date.now());
}

// Checks the End time first, so the display never shows a Phase that is already Expired.
function update(): void {
  // checkEndTime also returns whether the Chime is due; #7 plays it then.
  timer.checkEndTime(Date.now());
  render();
}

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
    const now = Date.now();
    // Check first: an action must never act on a Phase whose End time has already passed.
    timer.checkEndTime(now);
    action(now);
    scheduleEndTimeCheck();
    update();
  });
}

setInterval(update, DISPLAY_REFRESH_MS);

// Check and recompute immediately when the user comes back to the tab, so the display
// never shows a stale value while waiting for the next (throttled) refresh.
document.addEventListener("visibilitychange", update);
window.addEventListener("focus", update);
window.addEventListener("pageshow", update);

update();
