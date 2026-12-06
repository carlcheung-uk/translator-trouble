import { COMPANY } from "../copy";
import type { EngineState } from "../game/engine";
import { templateById } from "../game/generate";
import { highlightText } from "../game/highlight";
import type { LevelDef } from "../game/levels";
import { displayText } from "../game/mask";
import { ACTIONS, ROUTES } from "../game/routing";
import { moodAt, moodLabel, remainingRatio } from "../game/scoring";
import type { ActionId, CallTemplate, Lang, Mode, RouteId, Segment } from "../game/types";
import type { MishapVisual } from "../game/consequences";
import { Footer } from "./Footer";
import { Finch, Icon, Lorry } from "./icons";

export interface ToastModel {
  id: number;
  tone: "good" | "bad";
  title: string;
  detail: string;
  visual: MishapVisual | null;
}

const HTML_LANG: Record<Lang, string> = {
  en: "en-GB",
  yue: "zh-HK",
  cmn: "zh-CN",
};

export function GameScreen({
  level,
  mode,
  engine,
  focusId,
  routePick,
  actionPick,
  muted,
  speechOk,
  toast,
  shake,
  onFocus,
  onRoute,
  onAction,
  onDispatch,
  onHint,
  onMute,
  onQuit,
}: {
  level: LevelDef;
  mode: Mode;
  engine: EngineState;
  focusId: string | null;
  routePick: RouteId | null;
  actionPick: ActionId;
  muted: boolean;
  speechOk: boolean;
  toast: ToastModel | null;
  shake: boolean;
  onFocus: (id: string) => void;
  onRoute: (id: RouteId) => void;
  onAction: (id: ActionId) => void;
  onDispatch: () => void;
  onHint: () => void;
  onMute: () => void;
  onQuit: () => void;
}) {
  const total = engine.resolved.length + engine.active.length + engine.queue.length;
  const focused = engine.active.find((call) => call.instanceId === focusId) ?? null;
  const template = focused ? templateById(focused.templateId) : null;
  const paired = engine.active.filter((call) => call.simultaneous).length >= 2;
  const nextIn = engine.queue[0] ? Math.max(0, Math.ceil((engine.queue[0].spawnAt - engine.now) / 1000)) : null;
  const languages = template ? [...new Set(template.segments.map((segment) => segment.lang))] : [];

  return (
    <div className={shake ? "shell shake" : "shell"} data-testid="game-screen">
      <div className="hazard" />
      <header className="topbar play-top">
        <Finch className="finch" />
        <div>
          <p className="eyebrow">{COMPANY}</p>
          <p className="yard-name">{level.name}</p>
        </div>
        <div className="hud">
          <span className="score" data-testid="score">
            {engine.score}
          </span>
          <span className={engine.combo >= 2 ? "combo hot" : "combo"} data-testid="combo">
            Streak {engine.combo}
          </span>
          <span className="progress">
            {engine.resolved.length}/{total}
          </span>
          <button type="button" className="mute" data-testid="mute" onClick={onMute} aria-pressed={muted}>
            {muted ? "Sound off" : speechOk ? "Sound on" : "Text only"}
          </button>
        </div>
      </header>
      {paired && (
        <p className="pair-banner" data-testid="curveball-pair">
          Two callers at once. Clear both before the mood meters boil over.
        </p>
      )}
      <main className="play">
        <div className="stack" data-testid="call-board">
          {engine.active.length === 0 && (
            <p className="waiting">
              Board clear.{nextIn === null ? " That was the shift." : ` Next caller in ${nextIn}s.`}
            </p>
          )}
          {engine.active.map((call) => {
            const card = templateById(call.templateId);
            const ratio = remainingRatio(call.spawnAt, call.durationMs, engine.now);
            const mood = moodAt(card.startMood, call.spawnAt, call.durationMs, engine.now);
            const seconds = Math.max(0, Math.ceil((ratio * call.durationMs) / 1000));
            return (
              <button
                key={call.instanceId}
                type="button"
                className={call.instanceId === focusId ? "pip on" : "pip"}
                onClick={() => onFocus(call.instanceId)}
                data-testid="call-pip"
              >
                <span>
                  <strong>{card.caller}</strong>
                  <em>{roleLabel(card.role)}</em>
                </span>
                <span className="pip-time" data-testid="timer">
                  {seconds}s
                </span>
                <span className="pip-mood" style={{ width: `${mood}%` }} />
              </button>
            );
          })}
        </div>
        <article
          className={template?.garbled ? "docket garbled" : "docket"}
          data-testid="call-card"
          data-garbled={template?.garbled ? "true" : "false"}
          data-codeswitch={template && new Set(template.segments.map((segment) => segment.lang)).size > 1 ? "true" : "false"}
        >
          {template && focused ? (
            <>
              <header className="docket-head">
                <span>Saltfinch docket</span>
                <span>{roleLabel(template.role)}</span>
              </header>
              <h2>{template.caller}</h2>
              <div className="chips">
                {languages.map((lang) => (
                  <span key={lang} className={`chip lang-${lang}`}>
                    {langLabel(lang)}
                  </span>
                ))}
                {template.garbled && <span className="chip bad">Bad line</span>}
                {languages.length > 1 && <span className="chip switch">Switches language</span>}
                {focused.simultaneous && <span className="chip pair">Simultaneous</span>}
              </div>
              <Mood
                mood={moodAt(template.startMood, focused.spawnAt, focused.durationMs, engine.now)}
                seconds={Math.max(
                  0,
                  Math.ceil(
                    (remainingRatio(focused.spawnAt, focused.durationMs, engine.now) * focused.durationMs) / 1000,
                  ),
                )}
                ratio={remainingRatio(focused.spawnAt, focused.durationMs, engine.now)}
              />
              <div className="transcript">
                {template.segments.map((segment, index) => (
                  <SegmentBlock
                    key={`${focused.instanceId}-${index}`}
                    segment={segment}
                    template={template}
                    mode={mode}
                  />
                ))}
              </div>
              {mode === "learner" && template.garbled && template.segments.some((segment) => segment.lang !== "en") && (
                <p className="garble-note">Bad line. The pronunciation is the full sentence; a few characters dropped out.</p>
              )}
              {mode === "learner" && template.keywords.length > 0 && (
                <ul className="gloss">
                  {template.keywords.map((keyword) => (
                    <li key={keyword.text} data-testid="keyword">
                      <Icon name={keyword.icon} />
                      <span>
                        <strong>{keyword.text}</strong>
                        <em>{keyword.romanisation}</em>
                        {keyword.meaning}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {mode === "learner" &&
                (focused.hintUsed ? (
                  <p className="hint" data-testid="hint-text">
                    {template.hint}
                  </p>
                ) : (
                  <button type="button" className="hint-button" data-testid="hint" onClick={onHint}>
                    English hint (−30)
                  </button>
                ))}
              {mode === "expert" && <p className="expert-note">Expert shift. No pronunciation and no hint.</p>}
            </>
          ) : (
            <p className="waiting">Waiting for the next voice on the radio.</p>
          )}
        </article>
        <section className="pad" aria-label="Route this caller">
          <h3>Extra action</h3>
          <div className="actions">
            {ACTIONS.map((action) => (
              <button
                key={action.id}
                type="button"
                className={actionPick === action.id ? "action on" : "action"}
                data-testid={`action-${action.id}`}
                onClick={() => onAction(action.id)}
                disabled={!focused}
              >
                <strong>{action.label}</strong>
                <small>{action.blurb}</small>
              </button>
            ))}
          </div>
          <h3>Send them to</h3>
          <div className="routes">
            {ROUTES.map((route) => (
              <button
                key={route.id}
                type="button"
                className={routePick === route.id ? "route on" : "route"}
                style={{ ["--swatch" as string]: route.swatch }}
                data-testid={`route-${route.id}`}
                onClick={() => onRoute(route.id)}
                disabled={!focused}
              >
                <strong>{route.short}</strong>
                <small>{route.blurb}</small>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="dispatch"
            data-testid="dispatch"
            onClick={onDispatch}
            disabled={!focused || !routePick}
          >
            {routePick ? "Send them through" : "Pick a door first"}
          </button>
          <button type="button" className="quit" onClick={onQuit}>
            Leave shift
          </button>
        </section>
      </main>
      {toast && (
        <div
          className={toast.tone === "good" ? "toast good" : "toast bad"}
          data-testid="consequence"
          data-visual={toast.visual ?? "none"}
          role="status"
        >
          <strong>{toast.title}</strong>
          <p>{toast.detail}</p>
        </div>
      )}
      {toast?.visual === "lorry" && (
        <div className="lorry-lane" data-testid="lorry">
          <Lorry />
        </div>
      )}
      <Footer />
    </div>
  );
}

function SegmentBlock({
  segment,
  template,
  mode,
}: {
  segment: Segment;
  template: CallTemplate;
  mode: Mode;
}) {
  const shown = displayText(
    segment.text,
    template.garbled,
    template.keywords.map((keyword) => keyword.text),
    template.id,
  );
  const slices = mode === "learner" ? highlightText(shown, template.keywords) : [{ text: shown, keyword: null }];
  return (
    <div className="segment">
      <p className="line" lang={HTML_LANG[segment.lang]} data-testid="segment" data-lang={segment.lang}>
        {slices.map((slice, index) =>
          slice.keyword ? (
            <mark key={index} className="kw">
              <Icon name={slice.keyword.icon} />
              {slice.text}
            </mark>
          ) : (
            <span key={index}>{slice.text}</span>
          ),
        )}
      </p>
      {mode === "learner" && segment.lang !== "en" && segment.romanisation && (
        <p className="roman" data-testid="romanisation" data-script={segment.lang === "yue" ? "jyutping" : "pinyin"}>
          {segment.romanisation}
        </p>
      )}
    </div>
  );
}

function Mood({ mood, seconds, ratio }: { mood: number; seconds: number; ratio: number }) {
  return (
    <div className="moods">
      <div>
        <span>Time</span>
        <div className="bar">
          <i style={{ width: `${Math.round(Math.max(0, Math.min(1, ratio)) * 100)}%` }} />
        </div>
        <strong>{seconds}s</strong>
      </div>
      <div>
        <span>Mood</span>
        <div className="bar mood">
          <i style={{ width: `${mood}%` }} />
        </div>
        <strong>{moodLabel(mood)}</strong>
      </div>
    </div>
  );
}

function roleLabel(role: CallTemplate["role"]): string {
  if (role === "driver") return "Driver";
  if (role === "supplier") return "Supplier";
  return "Customer";
}

function langLabel(lang: Lang): string {
  if (lang === "yue") return "粵 Cantonese";
  if (lang === "cmn") return "普 Mandarin";
  return "EN English";
}
