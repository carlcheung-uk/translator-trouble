import { describe, expect, it } from "vitest";
import { SCORE, accuracyOf, moodAt, remainingRatio, scoreResolution, starsFor } from "./scoring";

describe("scoring", () => {
  it("pays route, action and full speed on a calm fast clear", () => {
    const result = scoreResolution({
      routeCorrect: true,
      actionCorrect: true,
      timeRemainingRatio: 1,
      combo: 0,
      usedHint: false,
      mood: 0,
      timedOut: false,
    });
    expect(result).toEqual({ points: 230, combo: 1, fullyCorrect: true });
  });

  it("scales speed, mood and the hint cost before the combo multiplier", () => {
    const result = scoreResolution({
      routeCorrect: true,
      actionCorrect: true,
      timeRemainingRatio: 0.5,
      combo: 0,
      usedHint: true,
      mood: 55,
      timedOut: false,
    });
    expect(result.points).toBe(150);
    expect(result.combo).toBe(1);
  });

  it("applies a higher mood cut at the complaint threshold", () => {
    const result = scoreResolution({
      routeCorrect: true,
      actionCorrect: true,
      timeRemainingRatio: 0.5,
      combo: 0,
      usedHint: true,
      mood: 80,
      timedOut: false,
    });
    expect(result.points).toBe(140);
  });

  it("grows the combo and caps the multiplier", () => {
    const second = scoreResolution({
      routeCorrect: true,
      actionCorrect: true,
      timeRemainingRatio: 1,
      combo: 1,
      usedHint: false,
      mood: 0,
      timedOut: false,
    });
    expect(second.points).toBe(258);
    expect(second.combo).toBe(2);

    const capped = scoreResolution({
      routeCorrect: true,
      actionCorrect: true,
      timeRemainingRatio: 1,
      combo: 20,
      usedHint: false,
      mood: 0,
      timedOut: false,
    });
    expect(capped.points).toBe(451);
    expect(capped.combo).toBe(21);
  });

  it("zeroes a correct call rather than going negative when bonuses are wiped", () => {
    const result = scoreResolution({
      routeCorrect: true,
      actionCorrect: true,
      timeRemainingRatio: 0,
      combo: 0,
      usedHint: true,
      mood: 100,
      timedOut: false,
    });
    expect(result.points).toBeGreaterThanOrEqual(0);
    expect(result.fullyCorrect).toBe(true);
  });

  it("penalises a wrong route, a wrong action and a hang-up, and breaks the streak", () => {
    expect(
      scoreResolution({
        routeCorrect: false,
        actionCorrect: true,
        timeRemainingRatio: 1,
        combo: 4,
        usedHint: true,
        mood: 10,
        timedOut: false,
      }),
    ).toEqual({ points: -SCORE.wrongRoute, combo: 0, fullyCorrect: false });

    expect(
      scoreResolution({
        routeCorrect: true,
        actionCorrect: false,
        timeRemainingRatio: 1,
        combo: 4,
        usedHint: false,
        mood: 10,
        timedOut: false,
      }),
    ).toEqual({ points: -SCORE.wrongAction, combo: 0, fullyCorrect: false });

    expect(
      scoreResolution({
        routeCorrect: true,
        actionCorrect: true,
        timeRemainingRatio: 0.9,
        combo: 4,
        usedHint: false,
        mood: 90,
        timedOut: true,
      }),
    ).toEqual({ points: -SCORE.timeout, combo: 0, fullyCorrect: false });
  });

  it("clamps leftover time and derives mood from how long the caller has waited", () => {
    expect(remainingRatio(0, 100, 25)).toBeCloseTo(0.75);
    expect(remainingRatio(0, 100, 500)).toBe(0);
    expect(remainingRatio(0, 0, 0)).toBe(0);
    expect(moodAt(0, 0, 100, 50)).toBe(50);
    expect(moodAt(20, 0, 100, 100)).toBe(100);
    expect(moodAt(40, 10, 100, 10)).toBe(40);
  });

  it("awards stars from the level gates", () => {
    expect(starsFor("quiet-monday", 1200, 0.85)).toBe(3);
    expect(starsFor("quiet-monday", 1199, 0.85)).toBe(2);
    expect(starsFor("quiet-monday", 1200, 0.849)).toBe(2);
    expect(starsFor("quiet-monday", 700, 0.65)).toBe(2);
    expect(starsFor("quiet-monday", 699, 0.65)).toBe(1);
    expect(starsFor("quiet-monday", 315, 0.45)).toBe(1);
    expect(starsFor("quiet-monday", 314, 0.45)).toBe(0);
    expect(starsFor("quiet-monday", 1000, 0.44)).toBe(0);
    expect(starsFor("peak-season", 1900, 0.85)).toBe(3);
    expect(starsFor("peak-season", 1100, 0.65)).toBe(2);
    expect(starsFor("cny-rush", 2199, 0.9)).toBe(2);
    expect(starsFor("cny-rush", 2200, 0.85)).toBe(3);
  });

  it("treats an empty shift as zero accuracy", () => {
    expect(accuracyOf(0, 0)).toBe(0);
    expect(accuracyOf(3, 4)).toBeCloseTo(0.75);
  });
});
