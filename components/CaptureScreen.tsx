"use client";

import Link from "next/link";
import { useState } from "react";
import { clarityWord, TAG_COLORS, TAG_NAMES } from "@/lib/dream";
import { createDream } from "@/app/actions";

export function CaptureScreen() {
  const [clarity, setClarity] = useState(50);
  const [tags, setTags] = useState<Record<string, boolean>>(
    Object.fromEntries(TAG_NAMES.map((t) => [t, false]))
  );
  const [text, setText] = useState("");

  const toggle = (name: string) => setTags((prev) => ({ ...prev, [name]: !prev[name] }));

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
      <div
        style={{
          padding: "60px 22px 6px",
          flex: "none",
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
        }}
      >
        <Link
          href="/"
          className="rem-back"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: 12.5,
            letterSpacing: "0.08em",
            color: "rgba(196,181,253,0.55)",
            padding: "8px 4px",
            textDecoration: "none",
          }}
        >
          ← let it go
        </Link>
        <span
          style={{
            fontSize: 11,
            letterSpacing: "0.12em",
            color: "rgba(255,184,107,0.75)",
            background:
              "linear-gradient(100deg, rgba(255,184,107,0.55) 40%, #ffe3c2 50%, rgba(255,184,107,0.55) 60%)",
            backgroundSize: "200% 100%",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "remShimmer 7s linear infinite",
          }}
        >
          BEFORE IT FADES
        </span>
      </div>

      <form
        action={createDream}
        className="rem-scroll"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "14px 26px 50px",
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-fraunces), serif",
            fontWeight: 340,
            fontSize: 26,
            lineHeight: 1.25,
            color: "#EDE8FB",
            animation: "remBlurIn 1.4s ease both",
          }}
        >
          What do you still hold?
        </div>
        <textarea
          className="rem-cap"
          name="body"
          required
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="don't worry about order. fragments are enough…"
          style={{
            minHeight: 170,
            resize: "none",
            borderRadius: 18,
            padding: 18,
            background: "rgba(146,126,196,0.06)",
            border: "1px solid rgba(167,139,250,0.1)",
            color: "#E7E3F5",
            fontFamily: "var(--font-inter), sans-serif",
            fontWeight: 300,
            fontSize: 15,
            lineHeight: 1.7,
            transition: "border-color 0.5s, box-shadow 0.5s",
            animation: "remFade 1.4s ease 0.2s both",
          }}
        />

        <div style={{ animation: "remFade 1.4s ease 0.35s both" }}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: "0.1em",
              color: "rgba(196,181,253,0.5)",
              marginBottom: 14,
            }}
          >
            IT FELT…
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {TAG_NAMES.map((name) => {
              const on = tags[name];
              const color = TAG_COLORS[name];
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => toggle(name)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "9px 15px",
                    borderRadius: 999,
                    cursor: "pointer",
                    background: on ? "rgba(167,139,250,0.14)" : "rgba(146,126,196,0.05)",
                    border: `1px solid ${on ? "rgba(167,139,250,0.4)" : "rgba(167,139,250,0.1)"}`,
                    color: "rgba(231,227,245,0.75)",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: 12,
                    transition: "all 0.5s ease",
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: color,
                      color: color,
                      boxShadow: on ? `0 0 12px ${color}` : "none",
                      transition: "box-shadow 0.5s ease",
                    }}
                  />
                  {name}
                </button>
              );
            })}
          </div>
          {TAG_NAMES.filter((t) => tags[t]).map((t) => (
            <input key={t} type="hidden" name="tags" value={t} />
          ))}
        </div>

        <div style={{ animation: "remFade 1.4s ease 0.5s both" }}>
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
            <span>HOW CLEARLY DO YOU REMEMBER?</span>
            <span style={{ color: "#FFB86B" }}>{clarityWord(clarity)}</span>
          </div>
          <input
            className="rem-haze"
            type="range"
            name="clarity"
            min={0}
            max={100}
            value={clarity}
            onChange={(e) => setClarity(+e.target.value)}
            style={{ width: "100%", accentColor: "#FFB86B" }}
          />
        </div>

        <button
          type="submit"
          className="rem-keep"
          disabled={text.trim().length === 0}
          style={{
            marginTop: 6,
            width: "100%",
            padding: 16,
            borderRadius: 999,
            border: "none",
            cursor: "pointer",
            background: "radial-gradient(circle at 40% 20%, #ffd9ae, #FFB86B 60%, #e09a4f)",
            color: "#3a2410",
            fontFamily: "var(--font-inter), sans-serif",
            fontWeight: 500,
            fontSize: 14,
            letterSpacing: "0.04em",
            boxShadow: "0 0 28px rgba(255,184,107,0.35)",
            transition: "box-shadow 0.4s, transform 0.4s, opacity 0.4s",
            animation: "remFade 1.4s ease 0.65s both",
            opacity: text.trim().length === 0 ? 0.55 : 1,
          }}
        >
          Keep this dream
        </button>
        <div
          style={{
            textAlign: "center",
            fontSize: 11,
            color: "rgba(196,181,253,0.35)",
            animation: "remFade 1.4s ease 0.8s both",
          }}
        >
          shared anonymously · you can dissolve it anytime
        </div>
      </form>
    </div>
  );
}
