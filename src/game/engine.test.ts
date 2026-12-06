import { describe, expect, it } from "vitest";
import { advance, createEngine, dispatchCall, revealHint } from "./engine";
import { generateShift, templateById } from "./generate";
import { SCORE } from "./scoring";

describe("shift engine", () => {
  it("spawns the opening calls and scores a correct dispatch", () => {
    const shift = generateShift("quiet-monday", 2);
    const engine = createEngine(shift);
    const opened = advance(engine, 0);
    expect(opened.state.active.length).toBeGreaterThan(0);
    expect(opened.events.every((event) => event.type === "spawn")).toBe(true);

    const first = shift[0]!;
    const template = templateById(first.templateId);
    const wrong = template.route === "bay1" ? "bay2" : "bay1";
    const missed = dispatchCall(createEngine(shift), first.instanceId, wrong, "none", 400);
    expect(missed.state.score).toBe(-SCORE.wrongRoute);
    expect(missed.state.combo).toBe(0);

    const plain = dispatchCall(createEngine(shift), first.instanceId, template.route, template.action, 400);
    const hinted = dispatchCall(
      revealHint(advance(createEngine(shift), 0).state, first.instanceId),
      first.instanceId,
      template.route,
      template.action,
      400,
    );
    expect(plain.state.score).toBeGreaterThan(0);
    expect(plain.state.combo).toBe(1);
    expect(plain.events.some((event) => event.fullyCorrect)).toBe(true);
    expect(plain.state.score - hinted.state.score).toBe(SCORE.hint);
  });

  it("hangs up when the countdown runs out", () => {
    const shift = generateShift("peak-season", 5);
    const opened = advance(createEngine(shift), 0).state;
    const victim = opened.active[0]!;
    const late = advance(opened, victim.spawnAt + victim.durationMs);
    const timeouts = late.events.filter((event) => event.type === "timeout");
    expect(timeouts.length).toBeGreaterThan(0);
    expect(late.state.score).toBe(-SCORE.timeout * timeouts.length);
    expect(late.state.combo).toBe(0);
    expect(late.state.active.some((call) => call.instanceId === victim.instanceId)).toBe(false);
  });
});
