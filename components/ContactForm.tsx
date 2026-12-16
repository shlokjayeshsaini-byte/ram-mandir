"use client";
import { useId, useState, type FormEvent } from "react";
import { mandir } from "@/content/site";
import { contactSchema, fieldErrors, topics, type ContactField } from "@/lib/contact";

export function ContactForm() {
  const id = useId();
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      const found = fieldErrors(parsed.error);
      setErrors(found);
      (form.elements.namedItem(Object.keys(found)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const props = (name: ContactField) => ({
    id: `${id}-${name}`, name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });
  const error = (name: ContactField) => (errors[name] ? <p className="field-error" id={`${id}-${name}-error`}>{errors[name]}</p> : null);

  if (status === "sent") return <p role="status" className="form-note">Thank you. Your message has been sent, and the mandir will reply by email.</p>;
  return (
    <form onSubmit={onSubmit} noValidate className="form">
      <div><label htmlFor={`${id}-name`}>Your name</label><input {...props("name")} autoComplete="name" />{error("name")}</div>
      <div><label htmlFor={`${id}-email`}>Email</label><input {...props("email")} type="email" autoComplete="email" />{error("email")}</div>
      <div><label htmlFor={`${id}-phone`}>Phone (optional)</label><input {...props("phone")} type="tel" autoComplete="tel" />{error("phone")}</div>
      <div><label htmlFor={`${id}-topic`}>Subject</label><select {...props("topic")} defaultValue=""><option value="" disabled>Choose a subject</option>{topics.map((t) => <option key={t}>{t}</option>)}</select>{error("topic")}</div>
      <div className="full"><label htmlFor={`${id}-message`}>Message</label><textarea {...props("message")} rows={5} />{error("message")}</div>
      <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="full">
        <button className="btn" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send message"}</button>
        {status === "failed" ? <p role="alert" className="field-error">Your message could not be sent. Please email <a href={`mailto:${mandir.email}`}>{mandir.email}</a> instead.</p> : null}
      </div>
    </form>
  );
}
