import { actionLabel, routeLabel } from "../game/routing";
import type { CallTemplate } from "../game/types";
import { CALLS } from "./calls";

export interface ChineseRow {
  id: string;
  language: "Cantonese" | "Mandarin";
  text: string;
  romanisation: string;
  english: string;
  resolution: string;
}

export function chineseLineRows(calls: readonly CallTemplate[] = CALLS): ChineseRow[] {
  const rows: ChineseRow[] = [];
  for (const call of calls) {
    const chinese = call.segments.filter((segment) => segment.lang !== "en");
    chinese.forEach((segment, index) => {
      rows.push({
        id: chinese.length > 1 ? `${call.id}#${index + 1}` : call.id,
        language: segment.lang === "yue" ? "Cantonese" : "Mandarin",
        text: segment.text,
        romanisation: segment.romanisation ?? "",
        english: segment.english,
        resolution: `${routeLabel(call.route)} · ${actionLabel(call.action)}`,
      });
    });
  }
  return rows;
}

function cell(value: string): string {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

export function renderChineseMarkdown(rows: readonly ChineseRow[] = chineseLineRows()): string {
  const lines = [
    "# Chinese lines in Translator Trouble",
    "",
    "Canonical lines for proofreading. Cantonese is colloquial Traditional with jyutping tone numbers. Mandarin is Simplified with pinyin tone marks. A garbled call hides some characters on screen; the full line is listed here. If a caller switches language, each Chinese stretch has its own row.",
    "",
    "| id | language | Chinese text | romanisation | English meaning | correct route or action |",
    "| --- | --- | --- | --- | --- | --- |",
    ...rows.map(
      (row) =>
        `| ${cell(row.id)} | ${cell(row.language)} | ${cell(row.text)} | ${cell(row.romanisation)} | ${cell(row.english)} | ${cell(row.resolution)} |`,
    ),
    "",
  ];
  return lines.join("\n");
}
