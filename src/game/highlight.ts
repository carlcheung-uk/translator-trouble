import type { Keyword } from "./types";

export interface TextSlice {
  text: string;
  keyword: Keyword | null;
}

export function highlightText(text: string, keywords: readonly Keyword[]): TextSlice[] {
  const ordered = [...keywords].sort((a, b) => b.text.length - a.text.length);
  const owners: (Keyword | null)[] = Array.from({ length: [...text].length }, () => null);
  const chars = [...text];

  for (const keyword of ordered) {
    if (!keyword.text) continue;
    let from = 0;
    while (from < text.length) {
      const found = text.indexOf(keyword.text, from);
      if (found < 0) break;
      const end = found + keyword.text.length;
      const free = owners.slice(found, end).every((owner) => owner === null);
      if (free) {
        for (let index = found; index < end; index += 1) owners[index] = keyword;
      }
      from = found + keyword.text.length;
    }
  }

  const slices: TextSlice[] = [];
  let buffer = "";
  let current: Keyword | null = null;
  chars.forEach((char, index) => {
    const owner = owners[index] ?? null;
    if (index === 0) {
      current = owner;
      buffer = char;
      return;
    }
    const same = owner === current || (owner && current && owner.text === current.text);
    if (same) {
      buffer += char;
      return;
    }
    slices.push({ text: buffer, keyword: current });
    buffer = char;
    current = owner;
  });
  if (buffer) slices.push({ text: buffer, keyword: current });
  return slices;
}
