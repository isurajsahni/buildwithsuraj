"use client";

import { useId, useState } from "react";
import { site } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

const projectTypes = ["New website", "Online store", "Web application", "Redesign", "SEO or performance work", "Something else"];

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };
type Errors = Partial<Record<"name" | "email" | "type" | "message", string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const type = String(data.get("type") ?? "");
  const message = String(data.get("message") ?? "").trim();
  if (name.length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter an email address like name@example.com.";
  if (!type) errors.type = "Choose what the project is.";
  if (message.length < 20) errors.message = "Add a few more details, at least 20 characters.";
  return errors;
}

/**
 * Sends through Formspree when NEXT_PUBLIC_FORMSPREE_ID is set. Without it,
 * the same form opens the visitor's email app with the message filled in,
 * so it never pretends to send.
 */
export function ContactForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const viaEmail = !FORMSPREE_ID;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) return; // Bot trap.

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const type = String(data.get("type"));
    const message = String(data.get("message")).trim();

    if (viaEmail) {
      const subject = encodeURIComponent(`${type}: enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, type, message, _subject: `${type}: enquiry from ${name}` }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: "sent" });
    } catch {
      setStatus({
        kind: "error",
        message: `The message did not send. Check your connection and try again, or email ${site.email} directly.`,
      });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="py-6">
        <p className="v2-display text-[1.75rem] font-medium tracking-[-0.015em]">Message sent.</p>
        <p className="mt-3 opacity-80">Thanks for getting in touch. I&rsquo;ll reply by email.</p>
        <button type="button" className="v2-display mt-8 font-medium underline underline-offset-4" onClick={() => setStatus({ kind: "idle" })}>
          Send another message
        </button>
      </div>
    );
  }

  const label = "v2-display block text-[0.9375rem] font-medium";
  const field =
    "mt-2 block w-full rounded-lg border border-black/15 bg-white/45 px-4 py-3.5 text-[1rem] text-black outline-none transition-colors placeholder:text-black/40 hover:border-black/35 focus:border-black focus:bg-white/70 focus-visible:outline-none aria-[invalid=true]:border-[#a3160b]";
  const err = "mt-2 text-[0.875rem] font-medium text-[#a3160b]";

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-7" aria-describedby={`${id}-note`}>
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
            className={field}
          />
          {errors.name && (
            <p id={`${id}-name-err`} className={err}>
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
            className={field}
          />
          {errors.email && (
            <p id={`${id}-email-err`} className={err}>
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <fieldset aria-invalid={!!errors.type} aria-describedby={errors.type ? `${id}-type-err` : undefined}>
        <legend className={label}>What are you planning?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {projectTypes.map((t) => (
            <label key={t} className="relative cursor-pointer">
              <input type="radio" name="type" value={t} className="peer sr-only" />
              <span className="inline-block rounded-full border border-black/20 px-4 py-2 text-[0.9375rem] transition-colors hover:border-black peer-checked:border-black peer-checked:bg-black peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-black">
                {t}
              </span>
            </label>
          ))}
        </div>
        {errors.type && (
          <p id={`${id}-type-err`} className={err}>
            {errors.type}
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor={`${id}-message`} className={label}>
          Tell me about the project
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={5}
          required
          placeholder="What you need, any links, and a rough timeline."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${id}-message-err` : undefined}
          className={`${field} resize-y`}
        />
        {errors.message && (
          <p id={`${id}-message-err`} className={err}>
            {errors.message}
          </p>
        )}
      </div>

      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <button type="submit" className="v2-btn self-start" disabled={status.kind === "sending"}>
          {viaEmail ? "Open in your email app" : status.kind === "sending" ? "Sending…" : "Send message"}
          <ArrowUpRight size={18} aria-hidden />
        </button>
        <p id={`${id}-note`} className="text-[0.875rem] opacity-70">
          {viaEmail
            ? "This opens a pre-filled email to me. Nothing is stored on this site."
            : "Sent straight to my inbox. Nothing else is stored."}
        </p>
      </div>

      {status.kind === "error" && (
        <p role="alert" className="rounded-lg border border-[#a3160b]/40 bg-white/50 px-5 py-4 text-[0.9375rem]">
          {status.message}
        </p>
      )}
    </form>
  );
}
