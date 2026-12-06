import type { LevelId } from "./types";

export const SCORE = {
  route: 100,
  action: 50,
  speedMax: 80,
  hint: 30,
  wrongRoute: 60,
  wrongAction: 30,
  timeout: 40,
  comboStep: 0.12,
  comboCap: 8,
  moodMid: 55,
  moodMidCut: 10,
  moodHigh: 80,
  moodHighCut: 20,
} as const;

const STAR_GATES: Record<LevelId, { two: number; three: number }> = {
  "quiet-monday": { two: 700, three: 1200 },
  "peak-season": { two: 1100, three: 1900 },
  "cny-rush": { two: 1300, three: 2200 },
};

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export interface ScoreInput {
  routeCorrect: boolean;
  actionCorrect: boolean;
  timeRemainingRatio: number;
  combo: number;
  usedHint: boolean;
  mood: number;
  timedOut: boolean;
}

export interface ScoreResult {
  points: number;
  combo: number;
  fullyCorrect: boolean;
}

export function scoreResolution(input: ScoreInput): ScoreResult {
  if (input.timedOut) {
    return { points: -SCORE.timeout, combo: 0, fullyCorrect: false };
  }
  if (!input.routeCorrect) {
    return { points: -SCORE.wrongRoute, combo: 0, fullyCorrect: false };
  }
  if (!input.actionCorrect) {
    return { points: -SCORE.wrongAction, combo: 0, fullyCorrect: false };
  }
  const speed = Math.round(SCORE.speedMax * clamp01(input.timeRemainingRatio));
  const moodCut =
    input.mood >= SCORE.moodHigh ? SCORE.moodHighCut : input.mood >= SCORE.moodMid ? SCORE.moodMidCut : 0;
  const hint = input.usedHint ? SCORE.hint : 0;
  const base = SCORE.route + SCORE.action + speed - moodCut - hint;
  const next = input.combo + 1;
  const steps = Math.min(Math.max(next - 1, 0), SCORE.comboCap);
  const multiplier = 1 + SCORE.comboStep * steps;
  return {
    points: Math.max(0, Math.round(base * multiplier)),
    combo: next,
    fullyCorrect: true,
  };
}

export function starsFor(level: LevelId, score: number, accuracy: number): 0 | 1 | 2 | 3 {
  const gate = STAR_GATES[level];
  if (score >= gate.three && accuracy >= 0.85) return 3;
  if (score >= gate.two && accuracy >= 0.65) return 2;
  const one = Math.round(gate.two * 0.45);
  if (score >= one && accuracy >= 0.45) return 1;
  return 0;
}

export function accuracyOf(correct: number, total: number): number {
  if (total <= 0) return 0;
  return correct / total;
}

export function moodAt(startMood: number, spawnAt: number, durationMs: number, now: number): number {
  const elapsed = Math.min(durationMs, Math.max(0, now - spawnAt));
  const t = durationMs <= 0 ? 1 : elapsed / durationMs;
  return Math.round(startMood + t * (100 - startMood));
}

export function remainingRatio(spawnAt: number, durationMs: number, now: number): number {
  if (durationMs <= 0) return 0;
  return clamp01(1 - (now - spawnAt) / durationMs);
}

export function moodLabel(mood: number): string {
  if (mood >= 85) return "Filing a complaint";
  if (mood >= 65) return "Audibly steaming";
  if (mood >= 40) return "Tapping the wheel";
  return "Still civil";
}
