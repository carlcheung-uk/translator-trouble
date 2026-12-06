import type { LevelId, Mode } from "./game/types";

const KEY = "translator-trouble-v1";

export interface BestScore {
  score: number;
  stars: number;
}

interface SaveFile {
  bests: Record<string, BestScore>;
  muted: boolean;
  mode: Mode;
}

function empty(): SaveFile {
  return { bests: {}, muted: false, mode: "learner" };
}

function read(): SaveFile {
  if (typeof localStorage === "undefined") return empty();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Partial<SaveFile>;
    return {
      bests: parsed.bests ?? {},
      muted: Boolean(parsed.muted),
      mode: parsed.mode === "expert" ? "expert" : "learner",
    };
  } catch {
    return empty();
  }
}

function write(save: SaveFile): void {
  localStorage.setItem(KEY, JSON.stringify(save));
}

export function bestKey(level: LevelId, mode: Mode): string {
  return `${level}:${mode}`;
}

export function loadBests(): Record<string, BestScore> {
  return read().bests;
}

export function loadMuted(): boolean {
  return read().muted;
}

export function loadMode(): Mode {
  return read().mode;
}

export function saveMuted(muted: boolean): void {
  const save = read();
  save.muted = muted;
  write(save);
}

export function saveMode(mode: Mode): void {
  const save = read();
  save.mode = mode;
  write(save);
}

export function saveBest(level: LevelId, mode: Mode, score: number, stars: number): boolean {
  const save = read();
  const key = bestKey(level, mode);
  const previous = save.bests[key];
  if (previous && (score < previous.score || (score === previous.score && stars <= previous.stars))) {
    return false;
  }
  save.bests[key] = { score, stars };
  write(save);
  return !previous || score > previous.score;
}

export function bestForLevel(level: LevelId, bests: Record<string, BestScore>): BestScore | null {
  const found = [bests[bestKey(level, "learner")], bests[bestKey(level, "expert")]].filter(
    (item): item is BestScore => Boolean(item),
  );
  if (!found.length) return null;
  return found.sort((a, b) => b.score - a.score || b.stars - a.stars)[0] ?? null;
}
