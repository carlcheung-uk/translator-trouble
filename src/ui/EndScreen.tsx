import { COMPANY, CREDIT_LINE, YARD } from "../copy";
import type { ResolvedCall } from "../game/engine";
import type { LevelDef } from "../game/levels";
import { accuracyOf, starsFor } from "../game/scoring";
import type { Mode } from "../game/types";
import { Footer, Stars } from "./Footer";
import { Finch } from "./icons";

export function EndScreen({
  level,
  mode,
  resolved,
  score,
  bestCombo,
  record,
  bestScore,
  onAgain,
  onTitle,
}: {
  level: LevelDef;
  mode: Mode;
  resolved: ResolvedCall[];
  score: number;
  bestCombo: number;
  record: boolean;
  bestScore: number;
  onAgain: () => void;
  onTitle: () => void;
}) {
  const correct = resolved.filter((call) => call.fullyCorrect).length;
  const accuracy = accuracyOf(correct, resolved.length);
  const stars = starsFor(level.id, score, accuracy);
  const mishaps = resolved.length - correct;
  return (
    <div className="shell" data-testid="end-screen">
      <div className="hazard" />
      <header className="topbar">
        <Finch className="finch" />
        <div>
          <p className="eyebrow">{COMPANY}</p>
          <p className="yard-name">{YARD} · shift closed</p>
        </div>
      </header>
      <main className="end">
        <p className="kicker">{level.name}</p>
        <h1>The radio goes quiet</h1>
        <Stars value={stars} />
        <p className="end-score" data-testid="final-score">
          {score}
        </p>
        {record && <p className="record">New yard record</p>}
        <ul className="stats">
          <li>
            <strong>{correct}</strong>
            <span>cleared cleanly</span>
          </li>
          <li>
            <strong>{mishaps}</strong>
            <span>small disasters</span>
          </li>
          <li>
            <strong>×{bestCombo}</strong>
            <span>best streak</span>
          </li>
          <li>
            <strong>{Math.round(accuracy * 100)}%</strong>
            <span>accuracy</span>
          </li>
        </ul>
        <p className="end-note">
          {mode === "learner" ? "Learner / Recruiter" : "Expert"} · best on this device {bestScore}
        </p>
        <p className="credit" data-testid="end-credit">
          {CREDIT_LINE}
        </p>
        <div className="end-actions">
          <button type="button" className="dispatch" onClick={onAgain}>
            Run this shift again
          </button>
          <button type="button" className="quit" onClick={onTitle}>
            Back to the yard
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
