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
  /** The End time (ms); only a running Phase has one. */
  readonly endTime: number | undefined;
  /** Makes a ready Phase running; does nothing in any other state. */
  start(now: number): void;
  remainingTime(now: number): number;
  formattedRemainingTime(now: number): string;
  tabTitle(now: number): string;
}

export function createTimer(): Timer {
  const phase: Phase = "Focus";
  let state: State = "ready";
  let endTime: number | undefined;

  const remainingTime = (now: number) =>
    endTime === undefined ? DURATION[phase] : Math.max(0, endTime - now);

  return {
    get phase() {
      return phase;
    },
    get state() {
      return state;
    },
    get endTime() {
      return endTime;
    },
    start(now) {
      if (state !== "ready") return;
      endTime = now + remainingTime(now);
      state = "running";
    },
    remainingTime,
    formattedRemainingTime: (now) => formatRemainingTime(remainingTime(now)),
    tabTitle: (now) =>
      state === "running"
        ? tabTitle({ phase, state, remainingTime: remainingTime(now) })
        : tabTitle({ phase, state: "ready" }),
  };
}

// The paused variant arrives with Pause.
export type TabTitleInput =
  | { phase: Phase; state: "ready" }
  | { phase: Phase; state: "running"; remainingTime: number };

export function tabTitle(input: TabTitleInput): string {
  if (input.state === "running") {
    return `${formatRemainingTime(input.remainingTime)} · ${input.phase}`;
  }
  return `${input.phase} ready`;
}

/** Formats a Remaining time as `mm:ss`, rounding up so 00:00 only shows once expired. */
export function formatRemainingTime(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
