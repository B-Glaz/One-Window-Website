/**
 * The light-bending part of Liquid Glass.
 * A floating surface's rim refracts what is behind it through this displacement filter
 * (see styles/polish.css, .lg-rim). Browsers that cannot filter a backdrop through SVG
 * simply skip it and keep the frosted layer, so nothing breaks.
 */
export function LiquidGlassFilter() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        <filter id="lg-refract" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          {/* Smooth, low-frequency noise reads as the curvature of thick glass, not as ripples. */}
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="34" xChannelSelector="R" yChannelSelector="G" result="bent" />
          {/* A touch of chromatic lift where the light bends. */}
          <feColorMatrix in="bent" type="saturate" values="1.35" />
        </filter>
        {/* Night logos: turns a logo printed on white into white ink on transparent.
            Darker pixels become more opaque; the white background disappears. Used on the
            university logo strip in dark mode (components/universities/universities.module.css). */}
        <filter id="logo-knockout" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" result="ink" />
          <feComposite in="ink" in2="SourceAlpha" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}
