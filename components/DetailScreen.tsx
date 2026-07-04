"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import type { Dream } from "@/lib/dream";
import { clarityWord, memoryBlur, memorySat, textOpacity, timeAgo } from "@/lib/dream";
import { toggleFelt } from "@/app/actions";

const FELT_KEY = "rem-felt";

function feltSet(): Set<number> {
  try {
    return new Set(JSON.parse(localStorage.getItem(FELT_KEY) ?? "[]") as number[]);
  } catch {
    return new Set();
  }
}

export function DetailScreen({ dream }: { dream: Dream }) {
  const [clarity, setClarity] = useState(dream.clarity);
  const [felt, setFelt] = useState(false);
  const [initialFelt, setInitialFelt] = useState(false);
  const [, startTransition] = useTransition();

  useEffect(() => {
    const wasFelt = feltSet().has(dream.id);
    setFelt(wasFelt);
    setInitialFelt(wasFelt);
  }, [dream.id]);

  const feelIt = () => {
    const next = !felt;
    setFelt(next);
    const set = feltSet();
    if (next) set.add(dream.id);
    else set.delete(dream.id);
    localStorage.setItem(FELT_KEY, JSON.stringify([...set]));
    startTransition(() => toggleFelt(dream.id, next));
  };

  // dream.feltBy is the count as loaded (including you, if you had already felt it)
  const count = dream.feltBy + (felt === initialFelt ? 0 : felt ? 1 : -1);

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
      <div style={{ padding: "60px 22px 6px", flex: "none" }}>
        <Link
          href="/"
          className="rem-back"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: 12.5,
            letterSpacing: "0.08em",
            color: "rgba(196,181,253,0.55)",
            padding: "8px 4px",
            textDecoration: "none",
            display: "inline-block",
          }}
        >
          ← drift back
        </Link>
      </div>
      <div className="rem-scroll" style={{ flex: 1, overflowY: "auto", padding: "6px 26px 60px" }}>
        <div
          style={{
            position: "relative",
            height: 180,
            borderRadius: 20,
            overflow: "hidden",
            background: dream.base,
            filter: `blur(${memoryBlur(clarity)}px) saturate(${memorySat(clarity)})`,
            transition: "filter 0.6s ease",
            marginBottom: 26,
            animation: "remBlurIn 1.6s ease both",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-20%",
              left: 0,
              width: "70%",
              height: "130%",
              borderRadius: "50%",
              background: dream.ink1,
              animation: "remInk1 11s ease-in-out infinite",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-30%",
              right: "-5%",
              width: "65%",
              height: "130%",
              borderRadius: "50%",
              background: dream.ink2,
              animation: "remInk2 14s ease-in-out infinite",
            }}
          />
        </div>
        <div
          style={{
            fontFamily: "var(--font-fraunces), serif",
            fontWeight: 360,
            fontSize: 28,
            lineHeight: 1.2,
            color: "#EDE8FB",
            animation: "remBlurIn 1.5s ease 0.2s both",
          }}
        >
          {dream.title}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            margin: "16px 0 22px",
            fontSize: 11.5,
            color: "rgba(196,181,253,0.45)",
            animation: "remFade 1.4s ease 0.5s both",
          }}
        >
          {dream.tags.map((tag) => (
            <span key={tag.name} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: tag.color,
                  color: tag.color,
                  animation: "remOrb 3.6s ease-in-out infinite",
                }}
              />
              {tag.name}
            </span>
          ))}
          <span style={{ marginLeft: "auto" }}>
            {timeAgo(dream.createdAt)} · felt by {count}
          </span>
        </div>
        <div
          style={{
            fontSize: 15,
            fontWeight: 300,
            lineHeight: 1.75,
            color: `rgba(231,227,245,${textOpacity(clarity)})`,
            transition: "color 0.6s ease",
            whiteSpace: "pre-line",
            animation: "remBlurIn 1.8s ease 0.4s both",
          }}
        >
          {dream.body}
        </div>

        <div
          style={{
            marginTop: 36,
            padding: "20px 20px 22px",
            borderRadius: 18,
            background: "rgba(146,126,196,0.05)",
            border: "1px solid rgba(167,139,250,0.08)",
            animation: "remFade 1.6s ease 0.7s both",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 11,
              letterSpacing: "0.1em",
              color: "rgba(196,181,253,0.5)",
              marginBottom: 14,
            }}
          >
            <span>HOW CLEARLY THEY REMEMBER IT</span>
            <span style={{ color: "#FFB86B", transition: "opacity 0.4s" }}>{clarityWord(clarity)}</span>
          </div>
          <input
            className="rem-haze"
            type="range"
            min={0}
            max={100}
            value={clarity}
            onChange={(e) => setClarity(+e.target.value)}
            style={{ width: "100%", accentColor: "#FFB86B" }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 10,
              color: "rgba(196,181,253,0.35)",
              marginTop: 10,
            }}
          >
            <span>fading</span>
            <span>vivid</span>
          </div>
        </div>

        <button
          onClick={feelIt}
          style={{
            marginTop: 26,
            width: "100%",
            padding: 15,
            borderRadius: 999,
            cursor: "pointer",
            background: felt ? "rgba(255,184,107,0.16)" : "transparent",
            border: "1px solid rgba(255,184,107,0.5)",
            color: felt ? "#FFCE96" : "rgba(255,184,107,0.8)",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: 13.5,
            letterSpacing: "0.04em",
            transition: "background 0.6s ease, color 0.6s ease, box-shadow 0.6s ease",
            boxShadow: felt ? "0 0 30px -4px rgba(255,184,107,0.4)" : "none",
            animation: "remFade 1.6s ease 0.9s both",
          }}
        >
          {felt ? `you felt this too · ${count}` : `I felt this too · ${count}`}
        </button>
      </div>
    </div>
  );
}
