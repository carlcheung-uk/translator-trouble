import { CALLS } from "../data/calls";
import { LEVELS } from "./levels";
import type { CallTemplate, LevelId, ShiftCall } from "./types";

export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const out = items.slice();
  for (let index = out.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(rng() * (index + 1));
    const current = out[index];
    out[index] = out[swap] as T;
    out[swap] = current as T;
  }
  return out;
}

export function isCurveball(call: CallTemplate): boolean {
  const languages = new Set(call.segments.map((segment) => segment.lang));
  return call.garbled || languages.size > 1;
}

export function choosePairIndexes(length: number, pairCount: number, rng: () => number): number[] {
  const slots = shuffle(
    Array.from({ length: Math.max(0, length - 1) }, (_, index) => index + 1),
    rng,
  );
  const chosen: number[] = [];
  const blocked = new Set<number>();
  for (const slot of slots) {
    if (chosen.length >= pairCount) break;
    if (blocked.has(slot)) continue;
    chosen.push(slot);
    blocked.add(slot);
    blocked.add(slot - 1);
    blocked.add(slot + 1);
  }
  if (chosen.length < pairCount) {
    throw new Error(`Could not place ${pairCount} simultaneous pairs in a shift of ${length}`);
  }
  return chosen;
}

export function generateShift(levelId: LevelId, seed: number): ShiftCall[] {
  const level = LEVELS[levelId];
  const rng = mulberry32(seed >>> 0);
  const pool = CALLS.filter((call) => call.levels.includes(levelId));
  const curve = pool.filter(isCurveball);
  const plain = pool.filter((call) => !isCurveball(call));
  const targetCurve = Math.min(curve.length, Math.round(level.callCount * level.curveballRate));
  const picked: CallTemplate[] = [];
  const used = new Set<string>();

  const take = (source: readonly CallTemplate[], count: number) => {
    let remaining = count;
    for (const item of shuffle(source, rng)) {
      if (picked.length >= level.callCount || remaining <= 0) break;
      if (used.has(item.id)) continue;
      used.add(item.id);
      picked.push(item);
      remaining -= 1;
    }
  };

  take(curve, targetCurve);
  take(plain, level.callCount - picked.length);
  take(pool, level.callCount - picked.length);
  if (picked.length < level.callCount) {
    throw new Error(`Not enough calls to build ${levelId}`);
  }

  const ordered = shuffle(picked, rng);
  const pairSet = new Set(choosePairIndexes(ordered.length, level.pairCount, rng));
  let spawnAt = 0;
  return ordered.map((call, index) => {
    if (index === 0) spawnAt = 0;
    else if (!pairSet.has(index)) spawnAt += level.spawnEveryMs;
    const durationMs = Math.round(level.durationMs * (0.92 + rng() * 0.16));
    return {
      instanceId: `${call.id}#${index}`,
      templateId: call.id,
      spawnAt,
      durationMs,
      simultaneous: pairSet.has(index) || pairSet.has(index + 1),
    };
  });
}

export function templateById(id: string): CallTemplate {
  const found = CALLS.find((call) => call.id === id);
  if (!found) throw new Error(`Unknown call ${id}`);
  return found;
}
