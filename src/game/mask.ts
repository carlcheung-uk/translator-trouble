function hashString(salt: string): number {
  let hash = 2166136261;
  for (const char of salt) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function nextHash(hash: number, index: number): number {
  return (Math.imul(hash ^ index, 1664525) + 1013904223) >>> 0;
}

const CJK = /[\u3400-\u9fff]/;

export function maskChinese(text: string, protectedPhrases: readonly string[], salt: string): string {
  const protect = new Set<number>();
  for (const phrase of protectedPhrases) {
    if (!phrase) continue;
    let from = 0;
    while (from < text.length) {
      const found = text.indexOf(phrase, from);
      if (found < 0) break;
      for (let index = found; index < found + phrase.length; index += 1) protect.add(index);
      from = found + phrase.length;
    }
  }

  const chars = [...text];
  let hash = hashString(salt);
  let masked = 0;
  const out = chars.map((char, index) => {
    hash = nextHash(hash, index);
    if (protect.has(index) || !CJK.test(char)) return char;
    if (hash % 5 === 0) {
      masked += 1;
      return "▒";
    }
    return char;
  });

  if (masked < 2) {
    for (let index = 0; index < out.length && masked < 2; index += 1) {
      const original = chars[index];
      if (!original || protect.has(index) || !CJK.test(original) || out[index] === "▒") continue;
      out[index] = "▒";
      masked += 1;
    }
  }

  return out.join("");
}

export function displayText(
  text: string,
  garbled: boolean,
  protectedPhrases: readonly string[],
  salt: string,
): string {
  if (!garbled) return text;
  if (![...text].some((char) => CJK.test(char))) return text;
  return maskChinese(text, protectedPhrases, salt);
}
