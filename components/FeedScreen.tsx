"use client";

import Link from "next/link";
import { useEffect } from "react";
import type { Dream } from "@/lib/dream";
import { excerpt, memoryBlur, memorySat, timeAgo } from "@/lib/dream";

export function FeedScreen({ dreams }: { dreams: Dream[] }) {
  // reset the parallax offset when returning to the feed
  useEffect(() => {
    const blobs = document.getElementById("rem-blobs");
    if (blobs) blobs.style.marginTop = "0px";
  }, []);

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    // parallax: background drifts at a third of scroll speed
    const blobs = document.getElementById("rem-blobs");
    if (blobs) blobs.style.marginTop = `${-e.currentTarget.scrollTop * 0.3}px`;
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        animation: "remFade 1.1s ease both",
        zIndex: 3,
      }}
    >
      <div style={{ padding: "64px 26px 14px", flex: "none" }}>
        <div
          style={{
            fontFamily: "var(--font-fraunces), serif",
            fontWeight: 340,
            fontSize: 36,
            color: "#EDE8FB",
            animation: "remBreathe 6s ease-in-out infinite alternate",
            textShadow: "0 0 28px rgba(167,139,250,0.35)",
          }}
        >
          Rem
        </div>
        <div
          style={{
            marginTop: 6,
            fontSize: 12.5,
            fontWeight: 300,
            letterSpacing: "0.06em",
            color: "rgba(196,181,253,0.55)",
            background:
              "linear-gradient(100deg, rgba(196,181,253,0.45) 40%, rgba(255,214,166,0.95) 50%, rgba(196,181,253,0.45) 60%)",
            backgroundSize: "200% 100%",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "remShimmer 9s linear infinite",
          }}
        >
          tonight, {dreams.length} {dreams.length === 1 ? "dream" : "dreams"} surfaced · all anonymous
        </div>
      </div>

      <div
        className="rem-scroll"
        onScroll={onScroll}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "12px 20px 130px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {dreams.map((dream, i) => (
          <DreamCard key={dream.id} dream={dream} index={i} />
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 150,
          pointerEvents: "none",
          background: "linear-gradient(to top, rgba(11,10,31,0.95) 20%, rgba(11,10,31,0))",
        }}
      />
      <Link
        href="/capture"
        aria-label="Capture a dream"
        style={{
          position: "absolute",
          bottom: 38,
          left: "50%",
          transform: "translateX(-50%)",
          width: 62,
          height: 62,
          borderRadius: "50%",
          border: "none",
          cursor: "pointer",
          background: "radial-gradient(circle at 35% 30%, #ffd9ae, #FFB86B 55%, #d98f45)",
          animation: "remPulse 3.5s ease-in-out infinite",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textDecoration: "none",
        }}
      >
        <span style={{ fontSize: 26, fontWeight: 300, color: "#3a2410", lineHeight: 1, marginTop: -2 }}>
          +
        </span>
      </Link>
    </div>
  );
}

const BOB_DURATIONS = [5.5, 6.5, 6, 7];

function DreamCard({ dream, index }: { dream: Dream; index: number }) {
  return (
    <Link
      href={`/dream/${dream.id}`}
      className="rem-card"
      style={{
        cursor: "pointer",
        borderRadius: 22,
        padding: "18px 18px 16px",
        background: "rgba(146,126,196,0.06)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(167,139,250,0.09)",
        boxShadow: "0 24px 60px -18px rgba(0,0,0,0.65)",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        animation: `remBob ${BOB_DURATIONS[index % 4]}s ease-in-out ${index * 0.8}s infinite alternate`,
      }}
    >
      <div
        style={{
          position: "relative",
          height: 96,
          borderRadius: 14,
          overflow: "hidden",
          background: dream.base,
          filter: `blur(${memoryBlur(dream.clarity)}px) saturate(${memorySat(dream.clarity)})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-20%",
            left: "5%",
            width: "70%",
            height: "120%",
            borderRadius: "50%",
            background: dream.ink1,
            animation: `remInk1 ${12 + (index % 4) * 2}s ease-in-out infinite`,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-30%",
            right: 0,
            width: "60%",
            height: "130%",
            borderRadius: "50%",
            background: dream.ink2,
            animation: `remInk2 ${15 + (index % 4) * 1}s ease-in-out infinite`,
          }}
        />
      </div>
      <div
        style={{
          fontFamily: "var(--font-fraunces), serif",
          fontWeight: 380,
          fontSize: 19,
          color: "#EDE8FB",
          animation: `remBlurIn 1.4s ease ${0.1 + index * 0.15}s both`,
        }}
      >
        {dream.title}
      </div>
      <div
        style={{
          fontSize: 13,
          fontWeight: 300,
          lineHeight: 1.55,
          color: "rgba(231,227,245,0.6)",
        }}
      >
        {excerpt(dream.body)}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 11,
          color: "rgba(196,181,253,0.45)",
        }}
      >
        {dream.tags.map((tag) => (
          <span key={tag.name} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: tag.color,
                color: tag.color,
                animation: `remOrb ${3.4 + (index % 4) * 0.3}s ease-in-out infinite`,
              }}
            />
            {tag.name}
          </span>
        ))}
        <span style={{ marginLeft: "auto" }}>
          {timeAgo(dream.createdAt)} · felt by {dream.feltBy}
        </span>
      </div>
    </Link>
  );
}
