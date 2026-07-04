// film grain overlay
export function Grain({ opacity = 0.36 }: { opacity?: number }) {
  return (
    <svg
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 40,
        mixBlendMode: "overlay",
        opacity,
      }}
    >
      <filter id="remNoise">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.8  0 0 0 0 0.78  0 0 0 0 0.9  0 0 0 0.55 0"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#remNoise)" />
    </svg>
  );
}
