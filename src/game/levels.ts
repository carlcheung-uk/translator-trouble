import type { LevelId } from "./types";

export interface LevelDef {
  id: LevelId;
  name: string;
  blurb: string;
  callCount: number;
  spawnEveryMs: number;
  durationMs: number;
  pairCount: number;
  curveballRate: number;
}

export const LEVELS: Record<LevelId, LevelDef> = {
  "quiet-monday": {
    id: "quiet-monday",
    name: "Quiet Monday",
    blurb: "A civilised yard. Calls mostly arrive one at a time, with time to read.",
    callCount: 8,
    spawnEveryMs: 12000,
    durationMs: 30000,
    pairCount: 1,
    curveballRate: 0.15,
  },
  "peak-season": {
    id: "peak-season",
    name: "Peak Season",
    blurb: "Everyone needed it yesterday. Timers shrink and the board fills up.",
    callCount: 12,
    spawnEveryMs: 5000,
    durationMs: 17000,
    pairCount: 2,
    curveballRate: 0.35,
  },
  "cny-rush": {
    id: "cny-rush",
    name: "Chinese New Year Rush",
    blurb: "Hampers, horns, and three languages. Two callers is a quiet moment.",
    callCount: 14,
    spawnEveryMs: 4000,
    durationMs: 13000,
    pairCount: 3,
    curveballRate: 0.5,
  },
};

export const LEVEL_ORDER: LevelId[] = ["quiet-monday", "peak-season", "cny-rush"];
