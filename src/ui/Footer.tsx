import { FOOTER_LINE } from "../copy";

export function Footer() {
  return (
    <footer className="site-footer" data-testid="footer">
      {FOOTER_LINE}
    </footer>
  );
}

export function Stars({ value }: { value: number }) {
  return (
    <span className="stars" aria-label={`${value} of 3 stars`}>
      {[1, 2, 3].map((star) => (
        <span key={star} className={star <= value ? "on" : "off"}>
          {star <= value ? "★" : "☆"}
        </span>
      ))}
    </span>
  );
}
