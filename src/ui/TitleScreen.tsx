import { COMPANY, YARD } from "../copy";
import { LEVELS, LEVEL_ORDER } from "../game/levels";
import { ACTIONS, ROUTES } from "../game/routing";
import type { LevelId, Mode } from "../game/types";
import type { BestScore } from "../storage";
import { bestForLevel } from "../storage";
import { Footer, Stars } from "./Footer";
import { Finch } from "./icons";

export function TitleScreen({
  mode,
  bests,
  onMode,
  onStart,
}: {
  mode: Mode;
  bests: Record<string, BestScore>;
  onMode: (mode: Mode) => void;
  onStart: (level: LevelId) => void;
}) {
  return (
    <div className="shell" data-testid="title-screen">
      <div className="hazard" />
      <header className="topbar">
        <Finch className="finch" />
        <div>
          <p className="eyebrow">{COMPANY}</p>
          <p className="yard-name">{YARD} control</p>
        </div>
        <span className="live">Radio live</span>
      </header>
      <main className="title-main">
        <section className="hero">
          <p className="kicker">Three languages. Nine doors.</p>
          <h1>
            Translator
            <span>Trouble</span>
          </h1>
          <p className="lede">
            The yard is loud, the line is worse, and nobody will repeat themselves. Work out what each caller needs
            and send them somewhere useful before the mood meter files a complaint.
          </p>
          <YardSketch />
        </section>
        <section className="modes" aria-label="Play mode">
          <button
            type="button"
            className={mode === "learner" ? "mode on" : "mode"}
            data-testid="mode-learner"
            onClick={() => onMode("learner")}
          >
            <strong>Learner / Recruiter</strong>
            <span>Pinyin and jyutping, keyword icons, and an English hint that costs 30 points.</span>
          </button>
          <button
            type="button"
            className={mode === "expert" ? "mode on" : "mode"}
            data-testid="mode-expert"
            onClick={() => onMode("expert")}
          >
            <strong>Expert</strong>
            <span>No pronunciation and no hints. The line is the line.</span>
          </button>
        </section>
        <section className="levels" aria-label="Shifts">
          {LEVEL_ORDER.map((id) => {
            const level = LEVELS[id];
            const best = bestForLevel(id, bests);
            return (
              <button
                key={id}
                type="button"
                className="level"
                data-testid={`level-${id}`}
                onClick={() => onStart(id)}
              >
                <span>
                  <strong>{level.name}</strong>
                  <em>{level.blurb}</em>
                </span>
                <span className="level-meta">
                  <Stars value={best?.stars ?? 0} />
                  <small>{best ? `Best ${best.score}` : "No score yet"}</small>
                </span>
              </button>
            );
          })}
        </section>
        <section className="key">
          <h2>Yard key</h2>
          <ul className="key-grid">
            {ROUTES.map((route) => (
              <li key={route.id}>
                <i style={{ background: route.swatch }} />
                <span>
                  <strong>{route.label}</strong>
                  {route.blurb}
                </span>
              </li>
            ))}
          </ul>
          <h2>Extra actions</h2>
          <ul className="actions-key">
            {ACTIONS.map((action) => (
              <li key={action.id}>
                <strong>{action.label}.</strong> {action.blurb}.
              </li>
            ))}
          </ul>
          <p className="note">
            Other depots in this fiction: Old Kiln Depot and North Glass Depot. Nothing here is a real company.
            Calls stack up, streaks reward fast correct routing, and a wrong door causes a small scene.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function YardSketch() {
  return (
    <svg className="yard" viewBox="0 0 640 160" role="img" aria-label="Four loading bays and a lorry">
      <rect x="16" y="34" width="400" height="102" rx="10" fill="#1c2633" />
      {[0, 1, 2, 3].map((bay) => (
        <g key={bay} transform={`translate(${36 + bay * 96} 50)`}>
          <rect width="78" height="70" rx="4" fill="#10161e" stroke="#f0a202" strokeOpacity="0.75" />
          <text x="39" y="44" textAnchor="middle" fill="#f6f1e7" fontSize="22" fontFamily="Outfit, sans-serif">
            {bay + 1}
          </text>
        </g>
      ))}
      <g transform="translate(438 74)">
        <rect width="112" height="34" rx="4" fill="#f0a202" />
        <path d="M112 6h36l24 14v14H112z" fill="#e08a16" />
        <rect x="130" y="12" width="16" height="10" rx="1" fill="#f7f1e6" />
        <circle cx="28" cy="40" r="9" fill="#141a22" />
        <circle cx="80" cy="40" r="9" fill="#141a22" />
        <circle cx="146" cy="40" r="9" fill="#141a22" />
      </g>
    </svg>
  );
}
