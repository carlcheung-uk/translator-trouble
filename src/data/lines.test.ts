import { describe, expect, it } from "vitest";
import { CREDIT_LINE, FOOTER_LINE } from "../copy";
import { CALLS } from "./calls";
import { chineseLineRows, renderChineseMarkdown } from "./lines";

describe("Chinese line export", () => {
  it("lists every Chinese stretch with the columns Carl will proofread", () => {
    const rows = chineseLineRows();
    const expected = CALLS.flatMap((call) => call.segments.filter((segment) => segment.lang !== "en"));
    expect(rows.length).toBe(expected.length);
    expect(rows.length).toBeGreaterThanOrEqual(40);
    expect(new Set(rows.map((row) => row.id)).size).toBe(rows.length);
    for (const row of rows) {
      expect(row.language === "Cantonese" || row.language === "Mandarin").toBe(true);
      expect(row.text.length).toBeGreaterThan(0);
      expect(row.romanisation.length).toBeGreaterThan(0);
      expect(row.english.length).toBeGreaterThan(0);
      expect(row.resolution).toContain("·");
    }
    const markdown = renderChineseMarkdown(rows);
    expect(markdown).toContain(
      "| id | language | Chinese text | romanisation | English meaning | correct route or action |",
    );
    for (const row of rows) {
      expect(markdown).toContain(row.text);
      expect(markdown).toContain(row.id);
    }
    const cantonese = rows.filter((row) => row.language === "Cantonese").length;
    const mandarin = rows.filter((row) => row.language === "Mandarin").length;
    expect(cantonese).toBeGreaterThan(0);
    expect(mandarin).toBeGreaterThan(0);
  });

  it("keeps the portfolio credit lines exact", () => {
    expect(CREDIT_LINE).toBe("Built by Carl Cheung, who works in English, Cantonese and Mandarin");
    expect(FOOTER_LINE).toBe("Built with AI tools (Grok Bot and Cursor)");
  });
});
