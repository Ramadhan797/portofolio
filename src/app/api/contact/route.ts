import { contactSubmission, getContactErrors, type ContactResponse } from "@/lib/contact/schema";
import { saveMessage } from "@/lib/contact/storage";

const MAX_BODY_BYTES = 16 * 1024;

function reply(body: ContactResponse, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

async function readBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError("Missing body");

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let body = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return JSON.parse(body + decoder.decode()) as unknown;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError("Body exceeds byte limit");
      }
      body += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return reply({ ok: false, error: "Pengiriman harus berasal dari halaman kontak." }, 403);
  }
  const mediaType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (mediaType !== "application/json") {
    return reply({ ok: false, error: "Format pesan tidak didukung." }, 415);
  }

  let body: unknown;
  try {
    body = await readBody(request);
  } catch (error) {
    if (error instanceof RangeError) {
      return reply({ ok: false, error: "Ukuran pesan melampaui batas." }, 413);
    }
    return reply({ ok: false, error: "Data pesan tidak dapat dibaca." }, 400);
  }

  const parsed = contactSubmission.safeParse(body);
  if (!parsed.success) {
    return reply({
      ok: false,
      error: "Periksa kembali isian formulir.",
      fields: getContactErrors(parsed.error),
    }, 422);
  }

  try {
    if (!await saveMessage(parsed.data)) {
      return reply({ ok: false, error: "Pengiriman ini berbenturan dengan pesan sebelumnya. Coba kirim lagi." }, 409);
    }
    return reply({ ok: true }, 201);
  } catch (error) {
    console.error("Contact persistence failed", error instanceof Error ? error.name : "UnknownError");
    return reply({ ok: false, error: "Pesan belum dapat disimpan. Silakan coba lagi." }, 503);
  }
}
