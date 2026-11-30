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
  /** Makes a running Phase paused, freezing its Remaining time; does nothing in any other state. */
  pause(now: number): void;
  /** Makes a paused Phase running again from its frozen Remaining time; does nothing in any other state. */
  resume(now: number): void;
  remainingTime(now: number): number;
  formattedRemainingTime(now: number): string;
  tabTitle(now: number): string;
}

export function createTimer(): Timer {
  const phase: Phase = "Focus";
  // A running Phase knows only its End time; a ready or paused one only its (frozen) Remaining time.
  let status:
    | { state: "ready" | "paused"; remainingTime: number }
    | { state: "running"; endTime: number } = { state: "ready", remainingTime: DURATION[phase] };

  const remainingTime = (now: number) =>
    status.state === "running" ? Math.max(0, status.endTime - now) : status.remainingTime;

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
    start(now) {
      if (status.state !== "ready") return;
      status = { state: "running", endTime: now + status.remainingTime };
    },
    pause(now) {
      if (status.state !== "running") return;
      status = { state: "paused", remainingTime: remainingTime(now) };
    },
    resume(now) {
      if (status.state !== "paused") return;
      status = { state: "running", endTime: now + status.remainingTime };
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
  | { phase: Phase; state: "running" | "paused"; remainingTime: number };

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
export function formatRemainingTime(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
