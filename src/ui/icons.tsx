import type { KeywordIcon } from "../game/types";

export function Finch({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#1c2430" stroke="#f0a202" strokeWidth="2" />
      <path
        d="M16 38c4-12 12-18 20-18 6 0 10 4 12 8-6 0-10 2-12 6 6 0 12 2 16 6-8 4-16 4-24 0-4 4-10 6-16 4 4-2 6-4 4-6z"
        fill="#f0a202"
      />
      <circle cx="40" cy="26" r="1.6" fill="#1c2430" />
    </svg>
  );
}

export function Icon({ name }: { name: KeywordIcon }) {
  const common = { viewBox: "0 0 24 24", "aria-hidden": true as const, className: "glyph" };
  switch (name) {
    case "bay":
      return (
        <svg {...common}>
          <path d="M4 20V9l8-5 8 5v11" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 20v-6h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "box":
      return (
        <svg {...common}>
          <path d="M4 8l8-4 8 4-8 4-8-4z" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 8v8l8 4 8-4V8" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 12v8" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 8v5l3 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "damage":
      return (
        <svg {...common}>
          <path d="M5 8h14v9H5z" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 8l2 4-2 2 3 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "money":
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "returns":
      return (
        <svg {...common}>
          <path d="M8 8H5v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 11a7 7 0 1 1 2 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "depot":
      return (
        <svg {...common}>
          <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="11" r="2" fill="currentColor" />
        </svg>
      );
    case "emergency":
      return (
        <svg {...common}>
          <path d="M12 4l8 14H4L12 4z" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 10v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="16.5" r="0.8" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="9" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 19c1.2-3 3.2-4.5 6-4.5S16.8 16 18 19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}

export function Lorry() {
  return (
    <svg className="lorry" viewBox="0 0 180 70" aria-hidden="true">
      <rect x="8" y="22" width="92" height="28" rx="3" fill="#f0a202" />
      <path d="M100 30h34l16 12v8H100z" fill="#d9861a" />
      <rect x="118" y="34" width="16" height="10" fill="#f7f1e6" />
      <circle cx="40" cy="54" r="8" fill="#1c2430" />
      <circle cx="78" cy="54" r="8" fill="#1c2430" />
      <circle cx="136" cy="54" r="8" fill="#1c2430" />
      <circle cx="40" cy="54" r="3" fill="#f4efe6" />
      <circle cx="78" cy="54" r="3" fill="#f4efe6" />
      <circle cx="136" cy="54" r="3" fill="#f4efe6" />
    </svg>
  );
}
