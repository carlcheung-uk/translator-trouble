import { describe, expect, it } from "vitest";
import { CALLS } from "../data/calls";
import { displayText } from "./mask";
import { highlightText } from "./highlight";
import { LEVELS, LEVEL_ORDER } from "./levels";
import { isActionId, isRouteId, routeLabel } from "./routing";
import { choosePairIndexes, generateShift, isCurveball, mulberry32, templateById } from "./generate";

const SIMPLIFIED_ONLY = "门车货时间发这国对账机电话后干湿个东头体还没样进仓处请问题订单运单紧刹蓝预团队迟应银钱号纸条财务额盘户装灯粮签显询联节礼库们广为说吗响来坏记";
const TRADITIONAL_ONLY = "門車貨時間發這國對賬機電話後乾濕標損個東頭體經還沒樣進倉處請問題訂單運單緊剎藍預團隊遲應銀錢號紙麵條財務額盤戶裝燈糧簽顯詢聯節禮庫們廣為說嗎響來臺萬與開關氣電語麼裡開壞記訂運";
const COLLOQUIAL = /[唔喺嘅啲咗嚟冇嗰佢係]/;
const TONE_MARK = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛ]/;

describe("call generation", () => {
  it("builds a deterministic shift with the level's shape", () => {
    for (const levelId of LEVEL_ORDER) {
      const level = LEVELS[levelId];
      const first = generateShift(levelId, 7);
      const second = generateShift(levelId, 7);
      expect(second).toEqual(first);
      expect(first).toHaveLength(level.callCount);
      expect(new Set(first.map((call) => call.instanceId)).size).toBe(level.callCount);
      expect(new Set(first.map((call) => call.templateId)).size).toBe(level.callCount);
      expect(first[0]?.spawnAt).toBe(0);
      for (let index = 1; index < first.length; index += 1) {
        expect(first[index]!.spawnAt).toBeGreaterThanOrEqual(first[index - 1]!.spawnAt);
      }
      const groups = new Map<number, number>();
      for (const call of first) groups.set(call.spawnAt, (groups.get(call.spawnAt) ?? 0) + 1);
      const sizes = [...groups.values()];
      expect(sizes.some((size) => size > 2)).toBe(false);
      expect(sizes.filter((size) => size === 2)).toHaveLength(level.pairCount);
      expect(first.filter((call) => call.simultaneous)).toHaveLength(level.pairCount * 2);

      const pool = CALLS.filter((call) => call.levels.includes(levelId));
      const available = pool.filter(isCurveball).length;
      const target = Math.min(available, Math.round(level.callCount * level.curveballRate));
      const curves = first.filter((call) => isCurveball(templateById(call.templateId)));
      expect(curves).toHaveLength(target);

      for (const call of first) {
        expect(call.durationMs).toBeGreaterThanOrEqual(Math.round(level.durationMs * 0.92));
        expect(call.durationMs).toBeLessThanOrEqual(Math.ceil(level.durationMs * 1.08));
        expect(templateById(call.templateId).levels).toContain(levelId);
      }
    }
  });

  it("keeps simultaneous pairs from collapsing into a pile across seeds", () => {
    for (const levelId of LEVEL_ORDER) {
      for (let seed = 1; seed <= 25; seed += 1) {
        const shift = generateShift(levelId, seed);
        const groups = new Map<number, number>();
        for (const call of shift) groups.set(call.spawnAt, (groups.get(call.spawnAt) ?? 0) + 1);
        expect([...groups.values()].some((size) => size > 2)).toBe(false);
      }
    }
    const rng = mulberry32(3);
    expect(mulberry32(3)()).toBeCloseTo(rng());
    expect(choosePairIndexes(14, 3, mulberry32(9))).toHaveLength(3);
  });

  it("gives Quiet Monday more time than the New Year rush", () => {
    const quiet = generateShift("quiet-monday", 4);
    const rush = generateShift("cny-rush", 4);
    const quietMin = Math.min(...quiet.map((call) => call.durationMs));
    const rushMax = Math.max(...rush.map((call) => call.durationMs));
    expect(quietMin).toBeGreaterThan(rushMax);
    expect(quiet).toHaveLength(8);
    expect(generateShift("peak-season", 4)).toHaveLength(12);
    expect(rush).toHaveLength(14);
  });

  it("keeps the catalogue routable, readable and in the right script", () => {
    const ids = CALLS.map((call) => call.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const levelId of LEVEL_ORDER) {
      const pool = CALLS.filter((call) => call.levels.includes(levelId));
      expect(pool.length).toBeGreaterThanOrEqual(LEVELS[levelId].callCount);
    }

    for (const call of CALLS) {
      expect(call.caller.length).toBeGreaterThan(0);
      expect(call.levels.length).toBeGreaterThan(0);
      expect(call.segments.length).toBeGreaterThan(0);
      expect(call.startMood).toBeGreaterThanOrEqual(0);
      expect(call.startMood).toBeLessThanOrEqual(100);
      expect(isRouteId(call.route)).toBe(true);
      expect(isActionId(call.action)).toBe(true);
      expect(call.hint).toContain(routeLabel(call.route));
      expect(call.hint).toContain(
        call.action === "delay"
          ? "Delay a slot"
          : call.action === "reroute"
            ? "Reroute to another depot"
            : call.action === "flag"
              ? "Flag damaged goods"
              : "No extra action",
      );
      for (const other of ["Loading Bay 1", "Loading Bay 2", "Loading Bay 3", "Loading Bay 4", "Goods-In", "Returns", "Accounts", "Customer Service", "Emergency/Breakdown"]) {
        if (other === routeLabel(call.route)) continue;
        expect(call.hint, call.id).not.toContain(other);
      }
      const spoken = call.segments.map((segment) => segment.text).join("\n");
      for (const keyword of call.keywords) {
        expect(spoken, `${call.id} keyword ${keyword.text}`).toContain(keyword.text);
      }
      const languages = new Set(call.segments.map((segment) => segment.lang));
      if (languages.size > 1) expect(isCurveball(call)).toBe(true);
      if (call.garbled) expect(isCurveball(call)).toBe(true);

      for (const segment of call.segments) {
        if (segment.lang === "en") continue;
        expect(segment.romanisation && segment.romanisation.length).toBeGreaterThan(0);
        expect(segment.english.length).toBeGreaterThan(0);
        expect(segment.romanisation).not.toMatch(/[\u3400-\u9fff]/);
        if (segment.lang === "yue") {
          expect(segment.text).toMatch(COLLOQUIAL);
          expect(segment.romanisation ?? "").toMatch(/^[A-Za-z0-9\s,.'?!-]+$/);
          expect(segment.romanisation ?? "").not.toMatch(TONE_MARK);
          for (const char of SIMPLIFIED_ONLY) expect(segment.text, call.id).not.toContain(char);
        }
        if (segment.lang === "cmn") {
          expect(segment.text).not.toMatch(COLLOQUIAL);
          expect(segment.romanisation ?? "").toMatch(TONE_MARK);
          for (const char of TRADITIONAL_ONLY) expect(segment.text, call.id).not.toContain(char);
        }
        const shown = displayText(
          segment.text,
          call.garbled,
          call.keywords.map((keyword) => keyword.text),
          call.id,
        );
        if (call.garbled && /[\u3400-\u9fff]/.test(segment.text)) {
          expect(shown).toContain("▒");
          expect(shown).not.toBe(segment.text);
          for (const keyword of call.keywords) {
            if (segment.text.includes(keyword.text)) expect(shown).toContain(keyword.text);
          }
        }
      }
    }
  });

  it("highlights the longer keyword when a shorter one sits inside it", () => {
    const slices = highlightText("請去退貨處", [
      { text: "退貨", romanisation: "teoi1 fo3", meaning: "return", icon: "returns" },
      { text: "退貨處", romanisation: "teoi1 fo3 cyu3", meaning: "returns desk", icon: "returns" },
    ]);
    expect(slices.map((slice) => [slice.text, slice.keyword?.text ?? null])).toEqual([
      ["請去", null],
      ["退貨處", "退貨處"],
    ]);
  });
});
