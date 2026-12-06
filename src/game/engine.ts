import { gradeChoice } from "./routing";
import { moodAt, remainingRatio, scoreResolution } from "./scoring";
import type { ShiftCall } from "./types";
import { templateById } from "./generate";

export interface ActiveCall {
  instanceId: string;
  templateId: string;
  spawnAt: number;
  durationMs: number;
  simultaneous: boolean;
  hintUsed: boolean;
}

export interface ResolvedCall {
  instanceId: string;
  templateId: string;
  fullyCorrect: boolean;
  routeCorrect: boolean;
  actionCorrect: boolean;
  timedOut: boolean;
  points: number;
  comboAfter: number;
  chosenRoute: string;
  chosenAction: string;
}

export interface EngineState {
  now: number;
  queue: ShiftCall[];
  active: ActiveCall[];
  resolved: ResolvedCall[];
  score: number;
  combo: number;
  bestCombo: number;
}

export interface EngineEvent {
  type: "spawn" | "timeout" | "resolved";
  instanceId: string;
  templateId: string;
  points: number;
  fullyCorrect: boolean;
  timedOut: boolean;
  routeCorrect: boolean;
  actionCorrect: boolean;
  chosenRoute: string;
  chosenAction: string;
  comboAfter: number;
}

export function createEngine(shift: readonly ShiftCall[]): EngineState {
  return {
    now: 0,
    queue: shift.map((call) => ({ ...call })),
    active: [],
    resolved: [],
    score: 0,
    combo: 0,
    bestCombo: 0,
  };
}

export function shiftComplete(state: EngineState): boolean {
  return state.queue.length === 0 && state.active.length === 0 && state.resolved.length > 0;
}

export function advance(state: EngineState, now: number): { state: EngineState; events: EngineEvent[] } {
  const events: EngineEvent[] = [];
  const due = state.queue.filter((call) => call.spawnAt <= now);
  const queue = state.queue.filter((call) => call.spawnAt > now);
  const spawned: ActiveCall[] = due.map((call) => ({
    instanceId: call.instanceId,
    templateId: call.templateId,
    spawnAt: call.spawnAt,
    durationMs: call.durationMs,
    simultaneous: call.simultaneous,
    hintUsed: false,
  }));
  for (const call of spawned) {
    events.push(emptyEvent("spawn", call));
  }

  const stillActive: ActiveCall[] = [];
  const resolved = state.resolved.slice();
  let score = state.score;
  let combo = state.combo;
  let bestCombo = state.bestCombo;

  for (const call of [...state.active, ...spawned]) {
    if (now >= call.spawnAt + call.durationMs) {
      const result = scoreResolution({
        routeCorrect: false,
        actionCorrect: false,
        timeRemainingRatio: 0,
        combo,
        usedHint: call.hintUsed,
        mood: 100,
        timedOut: true,
      });
      combo = result.combo;
      score += result.points;
      const record = settle(call, result.points, result.fullyCorrect, false, false, true, "", "", combo);
      resolved.push(record);
      events.push(eventFrom(record, "timeout"));
      continue;
    }
    stillActive.push(call);
  }

  return {
    state: { now, queue, active: stillActive, resolved, score, combo, bestCombo },
    events,
  };
}

export function revealHint(state: EngineState, instanceId: string): EngineState {
  return {
    ...state,
    active: state.active.map((call) =>
      call.instanceId === instanceId ? { ...call, hintUsed: true } : call,
    ),
  };
}

export function dispatchCall(
  state: EngineState,
  instanceId: string,
  route: string,
  action: string,
  now: number,
): { state: EngineState; events: EngineEvent[] } {
  const stepped = advance(state, now);
  const call = stepped.state.active.find((item) => item.instanceId === instanceId);
  if (!call) return stepped;

  const template = templateById(call.templateId);
  const grade = gradeChoice(template.route, template.action, route, action);
  const mood = moodAt(template.startMood, call.spawnAt, call.durationMs, now);
  const ratio = remainingRatio(call.spawnAt, call.durationMs, now);
  const result = scoreResolution({
    routeCorrect: grade.routeCorrect,
    actionCorrect: grade.actionCorrect,
    timeRemainingRatio: ratio,
    combo: stepped.state.combo,
    usedHint: call.hintUsed,
    mood,
    timedOut: false,
  });
  const record = settle(
    call,
    result.points,
    result.fullyCorrect,
    grade.routeCorrect,
    grade.actionCorrect,
    false,
    route,
    action,
    result.combo,
  );
  const bestCombo = Math.max(stepped.state.bestCombo, result.combo);
  const next: EngineState = {
    ...stepped.state,
    active: stepped.state.active.filter((item) => item.instanceId !== instanceId),
    resolved: [...stepped.state.resolved, record],
    score: stepped.state.score + result.points,
    combo: result.combo,
    bestCombo,
  };
  return {
    state: next,
    events: [...stepped.events, eventFrom(record, "resolved")],
  };
}

function settle(
  call: ActiveCall,
  points: number,
  fullyCorrect: boolean,
  routeCorrect: boolean,
  actionCorrect: boolean,
  timedOut: boolean,
  chosenRoute: string,
  chosenAction: string,
  comboAfter: number,
): ResolvedCall {
  return {
    instanceId: call.instanceId,
    templateId: call.templateId,
    fullyCorrect,
    routeCorrect,
    actionCorrect,
    timedOut,
    points,
    comboAfter,
    chosenRoute,
    chosenAction,
  };
}

function emptyEvent(type: EngineEvent["type"], call: ActiveCall): EngineEvent {
  return {
    type,
    instanceId: call.instanceId,
    templateId: call.templateId,
    points: 0,
    fullyCorrect: false,
    timedOut: false,
    routeCorrect: false,
    actionCorrect: false,
    chosenRoute: "",
    chosenAction: "",
    comboAfter: 0,
  };
}

function eventFrom(record: ResolvedCall, type: "timeout" | "resolved"): EngineEvent {
  return {
    type,
    instanceId: record.instanceId,
    templateId: record.templateId,
    points: record.points,
    fullyCorrect: record.fullyCorrect,
    timedOut: record.timedOut,
    routeCorrect: record.routeCorrect,
    actionCorrect: record.actionCorrect,
    chosenRoute: record.chosenRoute,
    chosenAction: record.chosenAction,
    comboAfter: record.comboAfter,
  };
}
