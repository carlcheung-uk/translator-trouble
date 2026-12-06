import { writeFileSync } from "node:fs";
import { renderChineseMarkdown } from "../src/data/lines";

const target = new URL("../chinese_lines.md", import.meta.url);
writeFileSync(target, renderChineseMarkdown());
console.log(`Wrote ${target.pathname}`);
