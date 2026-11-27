"use client";

import { useEffect, useState, type FormEvent } from "react";
import { bookingChoices } from "@/lib/data";
import { ArrowRight } from "./Icons";

type Errors = Partial<Record<"name" | "contact" | "message", string>>;

export default function BookingForm() {
  const [choice, setChoice] = useState<string>(bookingChoices[0]);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});

  // Any link with data-ritual="…" (ritual cards, service links) preselects that choice.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-ritual]");
      const value = el?.dataset.ritual;
      if (value && bookingChoices.includes(value)) setChoice(value);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Please tell us your name.";
    if (!data.email?.trim() && !data.phone?.trim()) next.contact = "Add an email or phone number so we can reply.";
    if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) next.contact = "That email address doesn't look right.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service: choice }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-label="Booking request">
      <fieldset>
        <legend>I&apos;m interested in</legend>
        <div className="pills">
          {bookingChoices.map((c) => (
            <button key={c} type="button" className="pill" aria-pressed={choice === c} onClick={() => setChoice(c)}>
              {c}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="form__row">
        <label className="field">
          Your name
          <input name="name" type="text" autoComplete="name" required aria-invalid={!!errors.name} />
          {errors.name && <span className="field__error">{errors.name}</span>}
        </label>
        <label className="field">
          Phone number
          <input name="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.contact} />
        </label>
      </div>
      <label className="field">
        Email address
        <input name="email" type="email" autoComplete="email" aria-invalid={!!errors.contact} />
        {errors.contact && <span className="field__error">{errors.contact}</span>}
      </label>
      <label className="field">
        Message
        <textarea name="message" rows={4} placeholder="Preferred date and time, or any questions" />
      </label>
      {/* honeypot: real visitors never see or fill this */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />

      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <button type="submit" className="btn btn--pink" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send booking request"} <ArrowRight />
        </button>
        <p className={`form__status ${status === "ok" ? "form__status--ok" : status === "error" ? "form__status--err" : ""}`} role="status">
          {status === "ok" && "Thank you — we'll be in touch to confirm your time."}
          {status === "error" && "Something went wrong. Please call or email us instead."}
        </p>
      </div>
    </form>
  );
}
