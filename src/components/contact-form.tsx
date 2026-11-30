"use client";

import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import {
  CONTACT_LIMITS,
  contactFields,
  getContactErrors,
  type ContactErrors,
  type ContactResponse,
} from "@/lib/contact/schema";

const shortFields = [
  { name: "name", label: "Nama", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
] as const;

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; text: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [length, setLength] = useState(0);
  const lastAttempt = useRef<{ id: string; signature: string } | null>(null);

  function showErrors(form: HTMLFormElement, fields: ContactErrors, text: string) {
    setErrors(fields);
    setStatus({ kind: "error", text });
    const first = (["name", "email", "message"] as const).find((key) => fields[key]);
    if (first) {
      requestAnimationFrame(() => {
        const field = form.elements.namedItem(first);
        if (field instanceof HTMLElement) field.focus();
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const checked = contactFields.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
    });
    if (!checked.success) {
      showErrors(form, getContactErrors(checked.error), "Periksa kembali isian formulir.");
      return;
    }

    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const signature = JSON.stringify(checked.data);
      if (lastAttempt.current?.signature !== signature) {
        lastAttempt.current = { id: crypto.randomUUID(), signature };
      }
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...checked.data,
          id: lastAttempt.current.id,
          website: data.get("website"),
        }),
      });
      const result = await response.json() as ContactResponse;
      if (!response.ok || !result.ok) {
        if (response.status === 409) lastAttempt.current = null;
        showErrors(form, result.ok ? {} : result.fields ?? {}, result.ok ? "Pesan belum dapat dikirim." : result.error);
        return;
      }

      form.reset();
      setLength(0);
      lastAttempt.current = null;
      setStatus({ kind: "sent" });
    } catch {
      showErrors(form, {}, "Pengiriman terputus. Silakan coba lagi.");
    }
  }

  const pending = status.kind === "sending";

  return (
    <form className="contact-form" method="post" action="/api/contact" onSubmit={handleSubmit} noValidate>
      <fieldset disabled={pending} aria-busy={pending} className="contact-fields">
        <legend className="sr-only">Kirim pesan</legend>
        <div className="contact-short-fields">
          {shortFields.map((field) => (
            <div className="form-field" key={field.name}>
              <label htmlFor={`contact-${field.name}`}>{field.label}</label>
              <input
                id={`contact-${field.name}`}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                maxLength={CONTACT_LIMITS[field.name]}
                aria-invalid={Boolean(errors[field.name])}
                aria-describedby={errors[field.name] ? `contact-error-${field.name}` : undefined}
                required
              />
              {errors[field.name] && <p id={`contact-error-${field.name}`} className="field-error">{errors[field.name]}</p>}
            </div>
          ))}
        </div>
        <div hidden><input name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="form-field">
          <div className="message-label">
            <label htmlFor="contact-message">Pesan</label>
            <span id="contact-limit">{length} / {CONTACT_LIMITS.message}</span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            maxLength={CONTACT_LIMITS.message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-error-message contact-limit" : "contact-limit"}
            onChange={(event) => setLength(event.target.value.length)}
            required
          />
          {errors.message && <p id="contact-error-message" className="field-error">{errors.message}</p>}
        </div>
        <button className="button button-primary" type="submit" disabled={pending}>
          {pending ? <LoaderCircle size={17} className="form-spinner" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
          {pending ? "Mengirim pesan" : "Kirim pesan"}
        </button>
      </fieldset>
      <div role="status" className={`form-status form-status-${status.kind}`}>
        {status.kind === "sent" && <><CheckCircle2 size={18} aria-hidden="true" /> Pesan berhasil dikirim.</>}
        {status.kind === "error" && status.text}
        {pending && <span className="sr-only">Sedang mengirim pesan.</span>}
      </div>
    </form>
  );
}
