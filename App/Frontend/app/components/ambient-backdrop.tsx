import type { CSSProperties } from "react";
import { AmbientFlight } from "./ambient-flight";

/**
 * The homepage's atmosphere for other pages: the same soft blue, coral and periwinkle glows
 * and floating light particles, as a fixed layer behind the page content.
 * Put it first inside a <main className="... has-ambient">. Styles: styles/ambient.css.
 * Now and then a small plane crosses from edge to edge (ambient-flight.tsx).
 * Purely decorative (aria-hidden); particles pause off-screen and respect reduced motion.
 */
const PARTICLES = 14;

export function AmbientBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="particle-field">
        {Array.from({ length: PARTICLES }, (_, index) => (
          <i
            key={index}
            style={
              {
                "--i": index,
                "--px": `${(index * 43) % 97}%`,
                "--py": `${8 + ((index * 31) % 84)}%`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <AmbientFlight />
    </div>
  );
}
