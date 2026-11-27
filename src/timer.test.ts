import { describe, expect, it } from "vitest";
import { createTimer, formatRemainingTime, tabTitle } from "./timer";

const MINUTE = 60_000;
const t0 = Date.UTC(2026, 10, 27, 9, 0, 0);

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

  it("is 'Focus ready' initially", () => {
    expect(createTimer().tabTitle(t0)).toBe("Focus ready");
  });
});
