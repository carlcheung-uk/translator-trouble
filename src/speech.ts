import { displayText } from "./game/mask";
import type { CallTemplate, Lang } from "./game/types";

const LANG: Record<Lang, string> = {
  en: "en-GB",
  yue: "zh-HK",
  cmn: "zh-CN",
};

export function speechAvailable(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function primeVoices(): void {
  if (!speechAvailable()) return;
  window.speechSynthesis.getVoices();
}

export function stopSpeech(): void {
  if (!speechAvailable()) return;
  window.speechSynthesis.cancel();
}

export function speakCall(template: CallTemplate, muted: boolean): void {
  if (muted || !speechAvailable()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const voices = synth.getVoices();
  const phrases = template.keywords.map((keyword) => keyword.text);
  for (const segment of template.segments) {
    const spoken = displayText(segment.text, template.garbled, phrases, template.id)
      .replace(/▒+/g, " ")
      .replace(/kssh/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!spoken) continue;
    const utter = new SpeechSynthesisUtterance(spoken);
    utter.lang = LANG[segment.lang];
    const wanted = utter.lang.toLowerCase();
    const voice =
      voices.find((item) => item.lang.toLowerCase() === wanted) ??
      voices.find((item) => item.lang.toLowerCase().startsWith(wanted.slice(0, 2)));
    if (voice) utter.voice = voice;
    utter.rate = segment.lang === "en" ? 1.02 : 0.94;
    synth.speak(utter);
  }
}
