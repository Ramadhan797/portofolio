import * as z from "zod";

export const CONTACT_LIMITS = { name: 80, email: 254, message: 2000 } as const;

export const contactFields = z.object({
  name: z.string().trim().min(2, "Masukkan nama dengan minimal 2 karakter.")
    .max(CONTACT_LIMITS.name, "Nama melebihi batas karakter."),
  email: z.string().trim().max(CONTACT_LIMITS.email, "Email melebihi batas karakter.")
    .pipe(z.email({ error: "Masukkan alamat email yang valid." })),
  message: z.string().trim().min(10, "Tulis pesan dengan minimal 10 karakter.")
    .max(CONTACT_LIMITS.message, "Pesan melebihi batas karakter."),
});

export const contactSubmission = contactFields.extend({
  id: z.uuid(),
  website: z.string().max(0).optional(),
});

export type ContactFields = z.infer<typeof contactFields>;
export type ContactSubmission = z.infer<typeof contactSubmission>;
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export function getContactErrors(error: z.ZodError<ContactFields>): ContactErrors {
  const fields = z.flattenError(error).fieldErrors;
  return { name: fields.name?.[0], email: fields.email?.[0], message: fields.message?.[0] };
}

export type ContactResponse = { ok: true } | { ok: false; error: string; fields?: ContactErrors };
