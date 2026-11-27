// Timer core. No browser dependencies; never reads the clock itself.
// Every query or operation that needs time takes the current wall-clock time (ms) as `now`.

export type Phase = "Focus" | "Break";
export type State = "ready" | "running" | "paused";

const MINUTE = 60_000;
const DURATION: Record<Phase, number> = {
  Focus: 25 * MINUTE,
  Break: 5 * MINUTE,
};

export interface Timer {
  readonly phase: Phase;
  readonly state: State;
  remainingTime(now: number): number;
  formattedRemainingTime(now: number): string;
  tabTitle(now: number): string;
}

export function createTimer(): Timer {
  const phase: Phase = "Focus";
  const state = "ready";
  const remainingTime = () => DURATION[phase];
  return {
    phase,
    state,
    remainingTime,
    formattedRemainingTime: () => formatRemainingTime(remainingTime()),
    tabTitle: () => tabTitle({ phase, state }),
  };
}

// Only the ready variant exists so far; running/paused arrive with Start and Pause.
export interface TabTitleInput {
  phase: Phase;
  state: "ready";
}

export function tabTitle({ phase }: TabTitleInput): string {
  return `${phase} ready`;
}

/** Formats a Remaining time as `mm:ss`, rounding up so 00:00 only shows once expired. */
export function formatRemainingTime(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
