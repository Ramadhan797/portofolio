import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import type { ContactFields } from "@/lib/contact/schema";

let client: PrismaClient | undefined;

export async function savePostgresMessage(url: string, id: string, content: ContactFields) {
  client ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString: url, max: 5, connectionTimeoutMillis: 4000 }),
  });

  await client.contactMessage.createMany({ data: { id, ...content }, skipDuplicates: true });
  return client.contactMessage.findUniqueOrThrow({
    where: { id },
    select: { name: true, email: true, message: true },
  });
}
