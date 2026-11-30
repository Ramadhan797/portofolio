import type { ContactFields, ContactSubmission } from "@/lib/contact/schema";

interface D1Statement {
  bind(...values: string[]): D1Statement;
  run(): Promise<unknown>;
  first<T>(): Promise<T | null>;
}

declare global {
  interface CloudflareEnv {
    DB?: { prepare(query: string): D1Statement };
  }
}

export async function saveMessage({ id, name, email, message }: ContactSubmission) {
  const content: ContactFields = { name, email, message };
  const url = process.env.DATABASE_URL;
  let saved: ContactFields | null;

  if (url) {
    const { savePostgresMessage } = await import("@/lib/contact/postgres");
    saved = await savePostgresMessage(url, id, content);
  } else {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const db = getCloudflareContext().env.DB;
    if (!db) throw new Error("Contact storage is unavailable");

    await db.prepare(
      "INSERT INTO contact_messages (id, name, email, message) VALUES (?, ?, ?, ?) ON CONFLICT (id) DO NOTHING",
    ).bind(id, name, email, message).run();
    saved = await db.prepare(
      "SELECT name, email, message FROM contact_messages WHERE id = ?",
    ).bind(id).first<ContactFields>();
  }

  if (!saved) throw new Error("Contact message could not be read after insertion");
  return saved.name === name && saved.email === email && saved.message === message;
}
