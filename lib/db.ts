import { createClient, type Client, type Row } from "@libsql/client";
import { Dream, Tag, TAG_COLORS } from "./dream";

// Remote Turso when TURSO_DATABASE_URL is set (production / Vercel),
// local file database otherwise (zero-config dev).
const globalForDb = globalThis as unknown as {
  remDb?: Client;
  remDbReady?: Promise<void>;
};

function client(): Client {
  if (!globalForDb.remDb) {
    globalForDb.remDb = createClient({
      url: process.env.TURSO_DATABASE_URL ?? "file:data/rem.db",
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
  }
  return globalForDb.remDb;
}

async function ready(): Promise<Client> {
  if (!globalForDb.remDbReady) {
    globalForDb.remDbReady = init().catch((e) => {
      globalForDb.remDbReady = undefined;
      throw e;
    });
  }
  await globalForDb.remDbReady;
  return client();
}

const HOUR = 3600_000;

async function init(): Promise<void> {
  if (!process.env.TURSO_DATABASE_URL) {
    const fs = await import("fs");
    fs.mkdirSync("data", { recursive: true });
  }
  const db = client();
  await db.execute(`
    CREATE TABLE IF NOT EXISTS dreams (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      clarity INTEGER NOT NULL,
      base TEXT NOT NULL,
      ink1 TEXT NOT NULL,
      ink2 TEXT NOT NULL,
      tags TEXT NOT NULL,
      felt_by INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    )
  `);
  await seed(db);
}

// fixed ids + OR IGNORE make seeding idempotent, even across
// concurrent cold starts on serverless
async function seed(db: Client) {
  const now = Date.now();
  const seeds = [
    {
      id: 1,
      title: "The staircase kept adding floors",
      body: "I climbed for what felt like hours. Every landing had the same door, slightly more ajar than the last.\n\nSomewhere around the twentieth floor I understood that the building was counting on me to stop, and that stopping was the only way to arrive. I kept climbing anyway.\n\nThe last thing I remember is the sound of a door I never reached, closing gently.",
      clarity: 74,
      base: "#12102e",
      ink1: "radial-gradient(circle, rgba(147,112,219,0.55), transparent 70%)",
      ink2: "radial-gradient(circle, rgba(94,144,152,0.5), transparent 70%)",
      tags: JSON.stringify(["lucid", "recurring"]),
      feltBy: 12,
      createdAt: now - 3 * HOUR,
    },
    {
      id: 2,
      title: "A door at the bottom of the sea",
      body: "No handle. Light leaked out around its edges. I wasn’t afraid — I was invited.\n\nThe water didn’t press on me the way water should. When I put my palm against the wood it was warm, like something on the other side had been leaning against it for a long time.",
      clarity: 48,
      base: "#0e1228",
      ink1: "radial-gradient(circle, rgba(78,131,168,0.6), transparent 70%)",
      ink2: "radial-gradient(circle, rgba(120,90,160,0.45), transparent 70%)",
      tags: JSON.stringify(["prophetic"]),
      feltBy: 31,
      createdAt: now - 5 * HOUR,
    },
    {
      id: 3,
      title: "My grandmother’s kitchen, but wrong",
      body: "Everything was where it should be, except the window looked out onto a different decade.\n\nShe was there, with her back to me, stirring something. I knew that if she turned around it wouldn’t be her face. I woke myself up before she could.",
      clarity: 30,
      base: "#170f24",
      ink1: "radial-gradient(circle, rgba(160,90,100,0.55), transparent 70%)",
      ink2: "radial-gradient(circle, rgba(90,70,140,0.5), transparent 70%)",
      tags: JSON.stringify(["unsettling", "recurring"]),
      feltBy: 19,
      createdAt: now - 8 * HOUR,
    },
    {
      id: 4,
      title: "A key I couldn’t put down",
      body: "It grew warmer the closer I got to the house. I woke before I found the lock. Most of it is gone now — just the weight of it in my hand, and the certainty that the lock exists.",
      clarity: 18,
      base: "#101226",
      ink1: "radial-gradient(circle, rgba(127,180,170,0.45), transparent 70%)",
      ink2: "radial-gradient(circle, rgba(140,110,180,0.45), transparent 70%)",
      tags: JSON.stringify(["lucid"]),
      feltBy: 7,
      createdAt: now - 11 * HOUR,
    },
  ];
  await db.batch(
    seeds.map((s) => ({
      sql: `INSERT OR IGNORE INTO dreams (id, title, body, clarity, base, ink1, ink2, tags, felt_by, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [s.id, s.title, s.body, s.clarity, s.base, s.ink1, s.ink2, s.tags, s.feltBy, s.createdAt],
    })),
    "write"
  );
}

function toDream(row: Row): Dream {
  const tags: Tag[] = (JSON.parse(String(row.tags)) as string[]).map((name) => ({
    name,
    color: TAG_COLORS[name] ?? "#A78BFA",
  }));
  return {
    id: Number(row.id),
    title: String(row.title),
    body: String(row.body),
    clarity: Number(row.clarity),
    base: String(row.base),
    ink1: String(row.ink1),
    ink2: String(row.ink2),
    tags,
    feltBy: Number(row.felt_by),
    createdAt: Number(row.created_at),
  };
}

export async function listDreams(): Promise<Dream[]> {
  const db = await ready();
  const result = await db.execute("SELECT * FROM dreams ORDER BY created_at DESC");
  return result.rows.map(toDream);
}

export async function getDream(id: number): Promise<Dream | null> {
  if (!Number.isInteger(id)) return null;
  const db = await ready();
  const result = await db.execute({ sql: "SELECT * FROM dreams WHERE id = ?", args: [id] });
  return result.rows[0] ? toDream(result.rows[0]) : null;
}

export async function insertDream(d: {
  title: string;
  body: string;
  clarity: number;
  base: string;
  ink1: string;
  ink2: string;
  tags: string[];
}): Promise<number> {
  const db = await ready();
  const result = await db.execute({
    sql: `INSERT INTO dreams (title, body, clarity, base, ink1, ink2, tags, felt_by, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?)`,
    args: [d.title, d.body, d.clarity, d.base, d.ink1, d.ink2, JSON.stringify(d.tags), Date.now()],
  });
  return Number(result.lastInsertRowid);
}

export async function adjustFelt(id: number, delta: 1 | -1): Promise<void> {
  const db = await ready();
  await db.execute({
    sql: "UPDATE dreams SET felt_by = MAX(0, felt_by + ?) WHERE id = ?",
    args: [delta, id],
  });
}
