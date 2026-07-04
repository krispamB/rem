// ambient ink layer: slow hue cycle + drifting blobs + rising motes
export function Ambient() {
  return (
    <>
      <div
        id="rem-blobs"
        style={{
          position: "absolute",
          inset: -80,
          pointerEvents: "none",
          opacity: 0.9,
          animation: "remHue 34s ease-in-out infinite",
          willChange: "transform",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "4%",
            left: "-22%",
            width: 360,
            height: 320,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(88,54,131,0.6) 0%, rgba(88,54,131,0) 70%)",
            filter: "blur(54px)",
            animation: "remDrift1 38s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "32%",
            right: "-26%",
            width: 340,
            height: 360,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(173,106,122,0.45) 0%, rgba(173,106,122,0) 70%)",
            filter: "blur(60px)",
            animation: "remDrift2 48s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-8%",
            left: "6%",
            width: 320,
            height: 300,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(78,131,138,0.42) 0%, rgba(78,131,138,0) 70%)",
            filter: "blur(52px)",
            animation: "remDrift3 44s ease-in-out infinite",
          }}
        />
      </div>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}>
        <Mote left="14%" size={3} color="rgba(231,227,245,0.7)" blur={0.5} duration={26} delay={0} />
        <Mote left="38%" size={2} color="rgba(196,181,253,0.7)" blur={0.5} duration={34} delay={6} />
        <Mote left="61%" size={3} color="rgba(255,184,107,0.55)" blur={0.7} duration={30} delay={13} />
        <Mote left="80%" size={2} color="rgba(231,227,245,0.6)" blur={0.5} duration={40} delay={19} />
        <Mote left="27%" size={2} color="rgba(127,212,193,0.55)" blur={0.6} duration={36} delay={10} />
      </div>
    </>
  );
}

function Mote({
  left,
  size,
  color,
  blur,
  duration,
  delay,
}: {
  left: string;
  size: number;
  color: string;
  blur: number;
  duration: number;
  delay: number;
}) {
  return (
    <span
      style={{
        position: "absolute",
        bottom: -10,
        left,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        filter: `blur(${blur}px)`,
        animation: `remMote ${duration}s linear ${delay}s infinite`,
      }}
    />
  );
}
