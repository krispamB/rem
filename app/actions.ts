"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adjustFelt, insertDream } from "@/lib/db";
import { deriveTitle, INK_PALETTES, TAG_NAMES } from "@/lib/dream";

export async function createDream(formData: FormData) {
  const text = String(formData.get("body") ?? "").trim();
  if (!text) return;

  const clarity = Math.min(100, Math.max(0, Number(formData.get("clarity") ?? 50)));
  const tags = formData
    .getAll("tags")
    .map(String)
    .filter((t) => TAG_NAMES.includes(t));

  const palette = INK_PALETTES[Math.floor(Math.random() * INK_PALETTES.length)];
  const { title, body } = deriveTitle(text);

  await insertDream({ title, body, clarity, tags, ...palette });

  revalidatePath("/");
  redirect("/");
}

export async function toggleFelt(id: number, felt: boolean) {
  await adjustFelt(id, felt ? 1 : -1);
  // no revalidatePath here: it would refresh the open detail page's props and
  // double-count against the optimistic +1. Feed and detail are force-dynamic,
  // so they re-render with fresh counts on every navigation anyway.
}
