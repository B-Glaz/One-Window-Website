import { AmbientFlight } from "./ambient-flight";

/**
 * The homepage's atmosphere for other pages: the same soft blue, coral and periwinkle glows,
 * as a fixed layer behind the page content. The floating particles stay on the homepage only
 * (one signature moment per site); inner pages keep the calm glow.
 * Put it first inside a <main className="... has-ambient">. Styles: styles/ambient.css.
 * Now and then a small plane crosses from edge to edge (ambient-flight.tsx).
 * Purely decorative (aria-hidden) and respects reduced motion.
 */
export function AmbientBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <AmbientFlight />
    </div>
  );
}
