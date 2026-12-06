export type LevelId = "quiet-monday" | "peak-season" | "cny-rush";

export type Mode = "learner" | "expert";

export type Role = "driver" | "supplier" | "customer";

export type RouteId =
  | "bay1"
  | "bay2"
  | "bay3"
  | "bay4"
  | "goods-in"
  | "returns"
  | "accounts"
  | "customer-service"
  | "emergency";

export type ActionId = "none" | "delay" | "reroute" | "flag";

export type Lang = "en" | "yue" | "cmn";

export type KeywordIcon =
  | "bay"
  | "box"
  | "clock"
  | "damage"
  | "money"
  | "returns"
  | "depot"
  | "emergency"
  | "person";

export interface Keyword {
  text: string;
  romanisation: string;
  meaning: string;
  icon: KeywordIcon;
}

export interface Segment {
  lang: Lang;
  text: string;
  romanisation?: string;
  english: string;
}

export interface CallTemplate {
  id: string;
  caller: string;
  role: Role;
  levels: LevelId[];
  garbled: boolean;
  startMood: number;
  route: RouteId;
  action: ActionId;
  hint: string;
  keywords: Keyword[];
  segments: Segment[];
}

export interface ShiftCall {
  instanceId: string;
  templateId: string;
  spawnAt: number;
  durationMs: number;
  simultaneous: boolean;
}
