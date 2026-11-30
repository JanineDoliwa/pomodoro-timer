import { describe, expect, it } from "vitest";
import { createTimer, formatRemainingTime, tabTitle, type Phase, type Timer } from "./timer";

const MINUTE = 60_000;
const t0 = Date.UTC(2026, 10, 27, 9, 0, 0);

// A timer whose given Phase is ready at t0. A Break is reached the real way: a Focus Expired just before t0.
function createReadyTimer(phase: Phase): Timer {
  const timer = createTimer();
  if (phase === "Break") {
    timer.start(t0 - 25 * MINUTE);
    timer.checkEndTime(t0);
  }
  return timer;
}

describe("initial state", () => {
  it("is a Focus that is ready with 25 minutes of Remaining time", () => {
    const timer = createTimer();

    expect(timer.phase).toBe("Focus");
    expect(timer.state).toBe("ready");
    expect(timer.remainingTime(t0)).toBe(25 * MINUTE);
  });
});

describe("Remaining time as mm:ss", () => {
  it.each([
    [25 * MINUTE, "25:00"],
    [5 * MINUTE, "05:00"],
    [61_000, "01:01"],
    [9_000, "00:09"],
    [0, "00:00"],
  ])("formats %i ms as %s", (ms, expected) => {
    expect(formatRemainingTime(ms)).toBe(expected);
  });

  it.each([
    [4 * MINUTE + 59_001, "05:00"],
    [59_001, "01:00"],
    [1, "00:01"],
  ])("rounds %i ms up to full seconds as %s", (ms, expected) => {
    expect(formatRemainingTime(ms)).toBe(expected);
  });

  it("shows the initial Focus as 25:00", () => {
    expect(createTimer().formattedRemainingTime(t0)).toBe("25:00");
  });
});

describe("tab title", () => {
  it.each([
    ["Focus", "Focus ready"],
    ["Break", "Break ready"],
  ] as const)("for a ready %s is %s", (phase, expected) => {
    expect(tabTitle({ phase, state: "ready" })).toBe(expected);
  });

  it.each([
    ["Focus", 12 * MINUTE + 34_000, "12:34 · Focus"],
    ["Break", 4 * MINUTE + 59_500, "05:00 · Break"],
  ] as const)("for a running %s with %i ms Remaining time is %s", (phase, remainingTime, expected) => {
    expect(tabTitle({ phase, state: "running", remainingTime })).toBe(expected);
  });

  it.each([
    ["Focus", 12 * MINUTE + 34_000, "⏸ 12:34 · Focus"],
    ["Break", 4 * MINUTE + 59_500, "⏸ 05:00 · Break"],
  ] as const)("for a paused %s with %i ms Remaining time is %s", (phase, remainingTime, expected) => {
    expect(tabTitle({ phase, state: "paused", remainingTime })).toBe(expected);
  });

  it("is 'Focus ready' initially", () => {
    expect(createTimer().tabTitle(t0)).toBe("Focus ready");
  });
});

describe("Start", () => {
  it("makes a ready Focus running with an End time 25 minutes from now", () => {
    const timer = createTimer();

    timer.start(t0);

    expect(timer.state).toBe("running");
    expect(timer.phase).toBe("Focus");
    expect(timer.endTime).toBe(t0 + 25 * MINUTE);
  });

  it("changes nothing when the Phase is already running", () => {
    const timer = createTimer();
    timer.start(t0);

    timer.start(t0 + 5 * MINUTE);

    expect(timer.state).toBe("running");
    expect(timer.endTime).toBe(t0 + 25 * MINUTE);
    expect(timer.remainingTime(t0 + 5 * MINUTE)).toBe(20 * MINUTE);
  });
});

describe("Pause", () => {
  it("makes a running Phase paused, freezes its Remaining time and drops the End time", () => {
    const timer = createTimer();
    timer.start(t0);

    timer.pause(t0 + 10 * MINUTE);

    expect(timer.state).toBe("paused");
    expect(timer.endTime).toBeUndefined();
    expect(timer.remainingTime(t0 + 10 * MINUTE)).toBe(15 * MINUTE);
    expect(timer.remainingTime(t0 + 70 * MINUTE)).toBe(15 * MINUTE);
  });

  it("gives a paused Focus the tab title '⏸ mm:ss · Focus'", () => {
    const timer = createTimer();
    timer.start(t0);
    timer.pause(t0 + 10 * MINUTE + 1_000);

    expect(timer.tabTitle(t0 + 70 * MINUTE)).toBe("⏸ 14:59 · Focus");
  });

  it("changes nothing when the Phase is ready", () => {
    const timer = createTimer();

    timer.pause(t0);

    expect(timer.state).toBe("ready");
    expect(timer.remainingTime(t0 + 10 * MINUTE)).toBe(25 * MINUTE);
  });

  it("changes nothing when the Phase is already paused", () => {
    const timer = createTimer();
    timer.start(t0);
    timer.pause(t0 + 10 * MINUTE);

    timer.pause(t0 + 20 * MINUTE);

    expect(timer.state).toBe("paused");
    expect(timer.remainingTime(t0 + 30 * MINUTE)).toBe(15 * MINUTE);
  });
});

describe("Resume", () => {
  it("makes a paused Phase running with an End time of now plus the frozen Remaining time", () => {
    const timer = createTimer();
    timer.start(t0);
    timer.pause(t0 + 10 * MINUTE);

    timer.resume(t0 + 70 * MINUTE);

    expect(timer.state).toBe("running");
    expect(timer.endTime).toBe(t0 + 85 * MINUTE);
  });

  it("lets the Remaining time keep decreasing from where it was paused", () => {
    const timer = createTimer();
    timer.start(t0);
    timer.pause(t0 + 10 * MINUTE);
    timer.resume(t0 + 70 * MINUTE);

    expect(timer.remainingTime(t0 + 70 * MINUTE)).toBe(15 * MINUTE);
    expect(timer.remainingTime(t0 + 75 * MINUTE)).toBe(10 * MINUTE);
    expect(timer.formattedRemainingTime(t0 + 75 * MINUTE + 1_000)).toBe("09:59");
  });

  it("changes nothing when the Phase is ready", () => {
    const timer = createTimer();

    timer.resume(t0);

    expect(timer.state).toBe("ready");
    expect(timer.endTime).toBeUndefined();
    expect(timer.remainingTime(t0 + 10 * MINUTE)).toBe(25 * MINUTE);
  });

  it("changes nothing when the Phase is running", () => {
    const timer = createTimer();
    timer.start(t0);

    timer.resume(t0 + 5 * MINUTE);

    expect(timer.state).toBe("running");
    expect(timer.endTime).toBe(t0 + 25 * MINUTE);
  });
});

describe("Reset", () => {
  // Brings a fresh timer into the given state; a paused one is paused 10 seconds after its Start.
  const arrange = {
    ready: () => {},
    running: (timer: Timer) => timer.start(t0),
    paused: (timer: Timer) => {
      timer.start(t0);
      timer.pause(t0 + 10_000);
    },
  };

  it.each([
    ["Focus", "running", "25:00", "Focus ready"],
    ["Focus", "paused", "25:00", "Focus ready"],
    ["Focus", "ready", "25:00", "Focus ready"],
    ["Break", "running", "05:00", "Break ready"],
    ["Break", "paused", "05:00", "Break ready"],
    ["Break", "ready", "05:00", "Break ready"],
  ] as const)(
    "makes a %s that is %s ready with %s, keeping it the same kind of Phase",
    (phase, state, display, title) => {
      const timer = createReadyTimer(phase);
      arrange[state](timer);

      timer.reset();

      const later = t0 + 2 * MINUTE;
      expect(timer.phase).toBe(phase);
      expect(timer.state).toBe("ready");
      expect(timer.endTime).toBeUndefined();
      expect(timer.formattedRemainingTime(later)).toBe(display);
      expect(timer.tabTitle(later)).toBe(title);
    },
  );

  it("lets a reset Phase start again with its full duration", () => {
    const timer = createTimer();
    timer.start(t0);
    timer.reset();

    timer.start(t0 + 10 * MINUTE);

    expect(timer.state).toBe("running");
    expect(timer.endTime).toBe(t0 + 35 * MINUTE);
  });
});

describe("Remaining time of a running Phase", () => {
  it.each([
    ["right after Start", 0, 25 * MINUTE],
    ["after 3 seconds", 3_000, 24 * MINUTE + 57_000],
    ["after 10 minutes", 10 * MINUTE, 15 * MINUTE],
    ["half a second before the End time", 25 * MINUTE - 500, 500],
    ["at the End time", 25 * MINUTE, 0],
    ["long after the End time", 40 * MINUTE, 0],
  ])("is End time minus now %s", (_label, elapsed, expected) => {
    const timer = createTimer();
    timer.start(t0);

    expect(timer.remainingTime(t0 + elapsed)).toBe(expected);
  });
});

describe("display of a running Phase", () => {
  it.each([
    [0, "25:00"],
    [1, "25:00"],
    [1_000, "24:59"],
    [25 * MINUTE - 1, "00:01"],
  ])("%i ms after Start shows %s", (elapsed, expected) => {
    const timer = createTimer();
    timer.start(t0);

    expect(timer.formattedRemainingTime(t0 + elapsed)).toBe(expected);
  });

  it("has the tab title 'mm:ss · Focus'", () => {
    const timer = createTimer();
    timer.start(t0);

    expect(timer.tabTitle(t0 + 1_000)).toBe("24:59 · Focus");
  });
});

describe("Expired", () => {
  it("makes a Break ready with 05:00 once a running Focus reaches its End time", () => {
    const timer = createTimer();
    timer.start(t0);

    timer.checkEndTime(t0 + 25 * MINUTE);

    expect(timer.phase).toBe("Break");
    expect(timer.state).toBe("ready");
    expect(timer.endTime).toBeUndefined();
    expect(timer.formattedRemainingTime(t0 + 25 * MINUTE)).toBe("05:00");
    expect(timer.tabTitle(t0 + 25 * MINUTE)).toBe("Break ready");
  });

  it("makes a Focus ready with 25:00 once a running Break reaches its End time", () => {
    const timer = createReadyTimer("Break");
    timer.start(t0);
    expect(timer.tabTitle(t0 + 1_000)).toBe("04:59 · Break");

    timer.checkEndTime(t0 + 5 * MINUTE);

    expect(timer.phase).toBe("Focus");
    expect(timer.state).toBe("ready");
    expect(timer.formattedRemainingTime(t0 + 5 * MINUTE)).toBe("25:00");
    expect(timer.tabTitle(t0 + 5 * MINUTE)).toBe("Focus ready");
  });

  it("reports the Chime as due exactly once per Expired Phase, however often the End time is checked", () => {
    const timer = createTimer();
    timer.start(t0);

    const chimeDue = [24 * MINUTE, 25 * MINUTE - 1, 25 * MINUTE, 25 * MINUTE + 250, 26 * MINUTE].map((elapsed) =>
      timer.checkEndTime(t0 + elapsed),
    );

    expect(chimeDue).toEqual([false, false, true, false, false]);
    expect(timer.phase).toBe("Break");
  });

  it("makes a Focus Expired exactly once when the Mac slept 40 minutes past its End time", () => {
    const timer = createTimer();
    timer.start(t0);
    const wakeUp = t0 + 25 * MINUTE + 40 * MINUTE;

    expect(timer.checkEndTime(wakeUp)).toBe(true);
    expect(timer.checkEndTime(wakeUp + 250)).toBe(false);

    expect(timer.phase).toBe("Break");
    expect(timer.state).toBe("ready");
    expect(timer.formattedRemainingTime(wakeUp + 10 * MINUTE)).toBe("05:00");
  });

  it("does not start the next Phase by itself", () => {
    const timer = createTimer();
    timer.start(t0);
    timer.checkEndTime(t0 + 25 * MINUTE);

    const muchLater = t0 + 3 * 60 * MINUTE;
    expect(timer.checkEndTime(muchLater)).toBe(false);
    expect(timer.phase).toBe("Break");
    expect(timer.state).toBe("ready");
    expect(timer.endTime).toBeUndefined();
    expect(timer.remainingTime(muchLater)).toBe(5 * MINUTE);
  });

  it("does nothing to a paused Phase, even long after its former End time", () => {
    const timer = createTimer();
    timer.start(t0);
    timer.pause(t0 + 10 * MINUTE);

    expect(timer.checkEndTime(t0 + 60 * MINUTE)).toBe(false);
    expect(timer.phase).toBe("Focus");
    expect(timer.state).toBe("paused");
    expect(timer.remainingTime(t0 + 60 * MINUTE)).toBe(15 * MINUTE);
  });

  it("does nothing to a ready Phase", () => {
    const timer = createTimer();

    expect(timer.checkEndTime(t0 + 60 * MINUTE)).toBe(false);
    expect(timer.phase).toBe("Focus");
    expect(timer.state).toBe("ready");
  });
});
