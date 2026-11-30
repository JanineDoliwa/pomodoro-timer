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
  remainingTime(now: ClockTime): Duration;
  /** The Remaining time at `now` as `mm:ss` (see `formatRemainingTime`). */
  formattedRemainingTime(now: ClockTime): string;
  tabTitle(now: ClockTime): string;
}

// A running Phase knows only its End time; a ready or paused one only its (frozen) Remaining time.
type Status =
  | { state: "ready" | "paused"; remainingTime: Duration }
  | { state: "running"; endTime: ClockTime };

/**
 * Creates a timer whose given Phase is ready with its full duration. The app always starts with a Focus;
 * the `phase` parameter lets tests begin with a Break, which otherwise only an Expired Focus leads to.
 */
export function createTimer(phase: Phase = "Focus"): Timer {
  let status: Status = { state: "ready", remainingTime: FULL_DURATION[phase] };

  const remainingTime = (now: ClockTime): Duration =>
    status.state === "running" ? Math.max(0, status.endTime - now) : status.remainingTime;

  // Start and Resume: run from the current (full or frozen) Remaining time, if `from` is the current state.
  const runFrom = (from: "ready" | "paused", now: ClockTime) => {
    if (status.state !== from) return;
    status = { state: "running", endTime: now + status.remainingTime };
  };

  return {
    get phase() {
      return phase;
    },
    get state() {
      return status.state;
    },
    get endTime() {
      return status.state === "running" ? status.endTime : undefined;
    },
    start: (now) => runFrom("ready", now),
    pause(now) {
      if (status.state !== "running") return;
      status = { state: "paused", remainingTime: remainingTime(now) };
    },
    resume: (now) => runFrom("paused", now),
    reset() {
      status = { state: "ready", remainingTime: FULL_DURATION[phase] };
    },
    remainingTime,
    formattedRemainingTime: (now) => formatRemainingTime(remainingTime(now)),
    tabTitle: (now) =>
      status.state === "ready"
        ? tabTitle({ phase, state: "ready" })
        : tabTitle({ phase, state: status.state, remainingTime: remainingTime(now) }),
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
