import { useEffect, useRef, useState } from "react";
import { advance, createEngine, dispatchCall, revealHint, shiftComplete } from "./game/engine";
import type { EngineEvent, EngineState } from "./game/engine";
import { generateShift, templateById } from "./game/generate";
import { LEVELS } from "./game/levels";
import { isActionId, isRouteId } from "./game/routing";
import { accuracyOf, starsFor } from "./game/scoring";
import { mishapFor, successDetail } from "./game/consequences";
import type { ActionId, LevelId, Mode, RouteId } from "./game/types";
import { blip } from "./sfx";
import { primeVoices, speakCall, speechAvailable, stopSpeech } from "./speech";
import { loadBests, loadMode, loadMuted, saveBest, saveMode, saveMuted } from "./storage";
import type { BestScore } from "./storage";
import { EndScreen } from "./ui/EndScreen";
import { GameScreen } from "./ui/GameScreen";
import type { ToastModel } from "./ui/GameScreen";
import { TitleScreen } from "./ui/TitleScreen";

type Phase = "title" | "play" | "end";

export function App() {
  const [phase, setPhase] = useState<Phase>("title");
  const [mode, setMode] = useState<Mode>("learner");
  const [muted, setMuted] = useState(false);
  const [speechOk, setSpeechOk] = useState(false);
  const [bests, setBests] = useState<Record<string, BestScore>>({});
  const [levelId, setLevelId] = useState<LevelId>("quiet-monday");
  const [engine, setEngine] = useState<EngineState | null>(null);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [routePick, setRoutePick] = useState<RouteId | null>(null);
  const [actionPick, setActionPick] = useState<ActionId>("none");
  const [toast, setToast] = useState<ToastModel | null>(null);
  const [shake, setShake] = useState(false);
  const [record, setRecord] = useState(false);

  const engineRef = useRef<EngineState | null>(null);
  const origin = useRef(0);
  const ended = useRef(false);
  const mutedRef = useRef(false);
  const levelRef = useRef<LevelId>("quiet-monday");
  const modeRef = useRef<Mode>("learner");
  const toastTimer = useRef(0);
  const shakeTimer = useRef(0);
  const toastSeq = useRef(1);
  const handleEventsRef = useRef<(events: EngineEvent[]) => void>(() => undefined);
  const finishRef = useRef<(state: EngineState) => void>(() => undefined);

  useEffect(() => {
    primeVoices();
    setBests(loadBests());
    const storedMuted = loadMuted();
    mutedRef.current = storedMuted;
    setMuted(storedMuted);
    const storedMode = loadMode();
    modeRef.current = storedMode;
    setMode(storedMode);
    const syncVoices = () => setSpeechOk(speechAvailable());
    syncVoices();
    if (!speechAvailable()) return;
    window.speechSynthesis.addEventListener("voiceschanged", syncVoices);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", syncVoices);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const level = params.get("level");
    if (level !== "quiet-monday" && level !== "peak-season" && level !== "cny-rush") return;
    const requested = params.get("mode");
    const nextMode = requested === "expert" || requested === "learner" ? requested : loadMode();
    const seedRaw = Number(params.get("seed"));
    const seed = Number.isFinite(seedRaw) && seedRaw > 0 ? Math.floor(seedRaw) : undefined;
    begin(level, nextMode, seed);
    // The query string is the entry point for a direct link into a shift.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== "play" || !focusId) return;
    const call = engineRef.current?.active.find((item) => item.instanceId === focusId);
    if (!call) return;
    speakCall(templateById(call.templateId), mutedRef.current);
  }, [focusId, phase]);

  useEffect(() => {
    if (phase !== "play" || !engine) return;
    if (focusId && engine.active.some((call) => call.instanceId === focusId)) return;
    const next = [...engine.active].sort(
      (a, b) => a.spawnAt + a.durationMs - (b.spawnAt + b.durationMs),
    )[0];
    setFocusId(next?.instanceId ?? null);
  }, [engine, focusId, phase]);

  useEffect(() => {
    if (phase !== "play") return;
    const id = window.setInterval(() => {
      const current = engineRef.current;
      if (!current || ended.current) return;
      const now = performance.now() - origin.current;
      const stepped = advance(current, now);
      engineRef.current = stepped.state;
      setEngine(stepped.state);
      if (stepped.events.length) handleEventsRef.current(stepped.events);
      if (shiftComplete(stepped.state)) finishRef.current(stepped.state);
    }, 100);
    return () => window.clearInterval(id);
  }, [phase]);

  function showToast(next: Omit<ToastModel, "id">) {
    window.clearTimeout(toastTimer.current);
    toastSeq.current += 1;
    setToast({ ...next, id: toastSeq.current });
    toastTimer.current = window.setTimeout(() => setToast(null), 5600);
  }

  function mostUrgent(state: EngineState): string | null {
    const next = [...state.active].sort((a, b) => a.spawnAt + a.durationMs - (b.spawnAt + b.durationMs))[0];
    return next?.instanceId ?? null;
  }

  handleEventsRef.current = (events) => {
    let rang = false;
    for (const event of events) {
      if (event.type === "spawn") {
        if (!rang) {
          blip("ring", mutedRef.current);
          rang = true;
        }
        continue;
      }
      const template = templateById(event.templateId);
      if (event.fullyCorrect && isRouteId(template.route)) {
        blip("ok", mutedRef.current);
        showToast({
          tone: "good",
          title: event.comboAfter >= 2 ? `Streak ×${event.comboAfter}` : "Routed",
          detail: successDetail(template.route, template.action, event.comboAfter),
          visual: null,
        });
        continue;
      }
      blip("bad", mutedRef.current);
      const mishap = mishapFor({
        caller: template.caller,
        chosenRoute: isRouteId(event.chosenRoute) ? event.chosenRoute : null,
        chosenAction: isActionId(event.chosenAction) ? event.chosenAction : null,
        timedOut: event.timedOut,
        routeCorrect: event.routeCorrect,
        actionCorrect: event.actionCorrect,
      });
      showToast({ tone: "bad", title: mishap.title, detail: mishap.detail, visual: mishap.visual });
      setShake(true);
      window.clearTimeout(shakeTimer.current);
      shakeTimer.current = window.setTimeout(() => setShake(false), 520);
    }
  };

  finishRef.current = (state) => {
    if (ended.current) return;
    ended.current = true;
    stopSpeech();
    const correct = state.resolved.filter((call) => call.fullyCorrect).length;
    const stars = starsFor(levelRef.current, state.score, accuracyOf(correct, state.resolved.length));
    const improved = saveBest(levelRef.current, modeRef.current, state.score, stars);
    setRecord(improved);
    setBests(loadBests());
    setPhase("end");
  };

  function begin(level: LevelId, nextMode: Mode, nextSeed?: number) {
    const chosen = nextSeed ?? Math.floor(Math.random() * 99991) + 1;
    const opened = advance(createEngine(generateShift(level, chosen)), 0).state;
    origin.current = performance.now();
    ended.current = false;
    engineRef.current = opened;
    levelRef.current = level;
    modeRef.current = nextMode;
    setLevelId(level);
    setMode(nextMode);
    setEngine(opened);
    setFocusId(mostUrgent(opened));
    setRoutePick(null);
    setActionPick("none");
    setToast(null);
    setRecord(false);
    setPhase("play");
    saveMode(nextMode);
    if (opened.active.length) blip("ring", mutedRef.current);
  }

  function send() {
    const current = engineRef.current;
    if (!current || !focusId || !routePick || ended.current) return;
    const now = performance.now() - origin.current;
    const result = dispatchCall(current, focusId, routePick, actionPick, now);
    engineRef.current = result.state;
    setEngine(result.state);
    handleEventsRef.current(result.events);
    setRoutePick(null);
    setActionPick("none");
    setFocusId(mostUrgent(result.state));
    if (shiftComplete(result.state)) finishRef.current(result.state);
  }

  function toggleMute() {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    saveMuted(next);
    if (next) stopSpeech();
  }

  if (phase === "play" && engine) {
    return (
      <GameScreen
        level={LEVELS[levelId]}
        mode={mode}
        engine={engine}
        focusId={focusId}
        routePick={routePick}
        actionPick={actionPick}
        muted={muted}
        speechOk={speechOk}
        toast={toast}
        shake={shake}
        onFocus={(id) => {
          setFocusId(id);
          setRoutePick(null);
          setActionPick("none");
        }}
        onRoute={setRoutePick}
        onAction={setActionPick}
        onDispatch={send}
        onHint={() => {
          if (mode !== "learner" || !focusId || !engineRef.current) return;
          const next = revealHint(engineRef.current, focusId);
          engineRef.current = next;
          setEngine(next);
        }}
        onMute={toggleMute}
        onQuit={() => {
          ended.current = true;
          stopSpeech();
          setToast(null);
          setPhase("title");
        }}
      />
    );
  }

  if (phase === "end" && engine) {
    return (
      <EndScreen
        level={LEVELS[levelId]}
        mode={mode}
        resolved={engine.resolved}
        score={engine.score}
        bestCombo={engine.bestCombo}
        record={record}
        bestScore={bests[`${levelId}:${mode}`]?.score ?? engine.score}
        onAgain={() => begin(levelId, mode)}
        onTitle={() => setPhase("title")}
      />
    );
  }

  return (
    <TitleScreen
      mode={mode}
      bests={bests}
      onMode={(next) => {
        modeRef.current = next;
        setMode(next);
        saveMode(next);
      }}
      onStart={(level) => begin(level, modeRef.current)}
    />
  );
}
