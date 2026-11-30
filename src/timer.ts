// Timer core. No browser dependencies; never reads the clock itself.
// Every query or operation that needs time takes the current wall-clock time as `now`.

export type Phase = "Focus" | "Break";
export type State = "ready" | "running" | "paused";

/** A wall-clock time in ms since the epoch, such as `now` or an End time. */
export type ClockTime = number;
/** A length of time in ms, such as a Remaining time. */
export type Duration = number;

const MINUTE: Duration = 60_000;
const FULL_DURATION: Record<Phase, Duration> = {
  Focus: 25 * MINUTE,
  Break: 5 * MINUTE,
};

const NEXT_PHASE: Record<Phase, Phase> = { Focus: "Break", Break: "Focus" };

export interface Timer {
  readonly phase: Phase;
  readonly state: State;
  /** The End time; only a running Phase has one. */
  readonly endTime: ClockTime | undefined;
  /** Makes a ready Phase running; does nothing in any other state. */
  start(now: ClockTime): void;
  /** Makes a running Phase paused, freezing its Remaining time; does nothing in any other state. */
  pause(now: ClockTime): void;
  /** Makes a paused Phase running again from its frozen Remaining time; does nothing in any other state. */
  resume(now: ClockTime): void;
  /** Makes the Phase ready again with its full duration, dropping any End time; keeps the kind of Phase. Works in every state. */
  reset(): void;
  /**
   * Checks whether a running Phase has reached its End time at `now`. If so, the Phase is Expired:
   * the next Phase (Break after Focus, Focus after Break) is ready with its full duration and nothing starts by itself.
   * Returns whether the Chime is due: true only for the call that made the Phase Expired, so exactly once per Phase.
   * Does nothing and returns false when the Phase is ready or paused.
   */
  checkEndTime(now: ClockTime): boolean;
  remainingTime(now: ClockTime): Duration;
  /** The Remaining time at `now` as `mm:ss` (see `formatRemainingTime`). */
  formattedRemainingTime(now: ClockTime): string;
  tabTitle(now: ClockTime): string;
}

// How far the current Phase has come: a running Phase knows only its End time,
// a ready or paused one only its (full or frozen) Remaining time.
type PhaseProgress =
  | { state: "ready" | "paused"; remainingTime: Duration }
  | { state: "running"; endTime: ClockTime };

const readyProgress = (phase: Phase): PhaseProgress => ({ state: "ready", remainingTime: FULL_DURATION[phase] });

/** Creates a timer whose first Phase is a Focus, ready with its full duration. */
export function createTimer(): Timer {
  let phase: Phase = "Focus";
  let progress = readyProgress(phase);

  const remainingTime = (now: ClockTime): Duration =>
    progress.state === "running" ? Math.max(0, progress.endTime - now) : progress.remainingTime;

  // Start and Resume: run from the current (full or frozen) Remaining time, if `from` is the current state.
  const runFrom = (from: "ready" | "paused", now: ClockTime) => {
    if (progress.state !== from) return;
    progress = { state: "running", endTime: now + progress.remainingTime };
  };

  return {
    get phase() {
      return phase;
    },
    get state() {
      return progress.state;
    },
    get endTime() {
      return progress.state === "running" ? progress.endTime : undefined;
    },
    start: (now) => runFrom("ready", now),
    pause(now) {
      if (progress.state !== "running") return;
      progress = { state: "paused", remainingTime: remainingTime(now) };
    },
    resume: (now) => runFrom("paused", now),
    reset() {
      progress = readyProgress(phase);
    },
    checkEndTime(now) {
      if (progress.state !== "running" || now < progress.endTime) return false;
      phase = NEXT_PHASE[phase];
      progress = readyProgress(phase);
      return true;
    },
    remainingTime,
    formattedRemainingTime: (now) => formatRemainingTime(remainingTime(now)),
    tabTitle: (now) =>
      progress.state === "ready"
        ? tabTitle({ phase, state: "ready" })
        : tabTitle({ phase, state: progress.state, remainingTime: remainingTime(now) }),
  };
}

export type TabTitleInput =
  | { phase: Phase; state: "ready" }
  | { phase: Phase; state: "running" | "paused"; remainingTime: Duration };

export function tabTitle(input: TabTitleInput): string {
  switch (input.state) {
    case "ready":
      return `${input.phase} ready`;
    case "running":
      return `${formatRemainingTime(input.remainingTime)} · ${input.phase}`;
    case "paused":
      return `⏸ ${formatRemainingTime(input.remainingTime)} · ${input.phase}`;
  }
}

/** Formats a Remaining time as `mm:ss`, rounding up so 00:00 only shows once expired. */
export function formatRemainingTime(ms: Duration): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
