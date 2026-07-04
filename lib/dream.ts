export type Tag = { name: string; color: string };

export type Dream = {
  id: number;
  title: string;
  body: string;
  clarity: number;
  base: string;
  ink1: string;
  ink2: string;
  tags: Tag[];
  feltBy: number;
  createdAt: number;
};

export const TAG_COLORS: Record<string, string> = {
  lucid: "#7FD4C1",
  recurring: "#A78BFA",
  unsettling: "#D98E8E",
  prophetic: "#E7A0B4",
};

export const TAG_NAMES = Object.keys(TAG_COLORS);

// ink washes for newly captured dreams, in the same nocturnal family as the seeds
export const INK_PALETTES = [
  {
    base: "#12102e",
    ink1: "radial-gradient(circle, rgba(147,112,219,0.55), transparent 70%)",
    ink2: "radial-gradient(circle, rgba(94,144,152,0.5), transparent 70%)",
  },
  {
    base: "#0e1228",
    ink1: "radial-gradient(circle, rgba(78,131,168,0.6), transparent 70%)",
    ink2: "radial-gradient(circle, rgba(120,90,160,0.45), transparent 70%)",
  },
  {
    base: "#170f24",
    ink1: "radial-gradient(circle, rgba(160,90,100,0.55), transparent 70%)",
    ink2: "radial-gradient(circle, rgba(90,70,140,0.5), transparent 70%)",
  },
  {
    base: "#101226",
    ink1: "radial-gradient(circle, rgba(127,180,170,0.45), transparent 70%)",
    ink2: "radial-gradient(circle, rgba(140,110,180,0.45), transparent 70%)",
  },
  {
    base: "#0f0e2a",
    ink1: "radial-gradient(circle, rgba(110,100,190,0.5), transparent 70%)",
    ink2: "radial-gradient(circle, rgba(160,120,120,0.4), transparent 70%)",
  },
  {
    base: "#141021",
    ink1: "radial-gradient(circle, rgba(100,150,160,0.5), transparent 70%)",
    ink2: "radial-gradient(circle, rgba(150,100,170,0.45), transparent 70%)",
  },
];

export function clarityWord(v: number): string {
  if (v < 25) return "fading";
  if (v < 50) return "hazy";
  if (v < 75) return "clear";
  return "vivid";
}

export function memoryBlur(clarity: number): string {
  return (((100 - clarity) / 100) * 16).toFixed(1);
}

export function memorySat(clarity: number): string {
  return (0.55 + (clarity / 100) * 0.45).toFixed(2);
}

export function textOpacity(clarity: number): string {
  return (0.5 + (clarity / 100) * 0.42).toFixed(2);
}

export function timeAgo(ts: number): string {
  const mins = Math.max(0, Math.floor((Date.now() - ts) / 60000));
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function excerpt(body: string, max = 120): string {
  const firstPara = body.split("\n").find((l) => l.trim().length > 0) ?? "";
  if (firstPara.length <= max) return firstPara;
  const cut = firstPara.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

export function deriveTitle(text: string): { title: string; body: string } {
  const trimmed = text.trim();
  const match = trimmed.match(/^[^.!?\n]+[.!?\n]?/);
  let title = (match ? match[0] : trimmed).replace(/[.!?\n]+$/, "").trim();
  if (title.length > 60) {
    const cut = title.slice(0, 56);
    title = cut.slice(0, Math.max(cut.lastIndexOf(" "), 30)) + "…";
  }
  const rest = trimmed.slice(match ? match[0].length : 0).trim();
  return { title, body: rest.length > 0 ? rest : trimmed };
}
