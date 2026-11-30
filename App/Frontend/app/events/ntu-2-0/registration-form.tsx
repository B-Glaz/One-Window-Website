"use client";

import { FormEvent, useRef, useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { ntuEvent } from "./content";

type EventField =
  | "name"
  | "email"
  | "phone"
  | "eventSession"
  | "educationLevel"
  | "attendeeType"
  | "contactConsent"
  | "message";

type LeadResponse = {
  submissionReference?: string;
  redirectTo?: string;
  error?: {
    message?: string;
    fieldErrors?: Partial<Record<EventField, string>>;
  };
};

type Attribution = Partial<
  Record<"source" | "medium" | "campaign" | "content" | "term", string>
>;

const attributionKeys = {
  src: "source",
  utm_source: "source",
  utm_medium: "medium",
  utm_campaign: "campaign",
  utm_content: "content",
  utm_term: "term",
} as const;

export function EventRegistrationForm() {
  const [errors, setErrors] = useState<
    Partial<Record<EventField | "form", string>>
  >({});
  const [pending, setPending] = useState(false);
  const idempotencyKey = useRef<string | null>(null);

  function readAttribution() {
    const params = new URLSearchParams(window.location.search);
    const next: Attribution = {};
    for (const [queryKey, field] of Object.entries(attributionKeys)) {
      const value = params.get(queryKey)?.trim().slice(0, 100);
      if (value && !next[field]) next[field] = value;
    }
    return next;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setErrors({});
    const data = new FormData(event.currentTarget);

    try {
      idempotencyKey.current ??= crypto.randomUUID();
      const response = await fetch("/api/v1/leads", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "idempotency-key": idempotencyKey.current,
        },
        body: JSON.stringify({
          formCode: ntuEvent.code,
          sourcePath: "/events/ntu-2-0",
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          attendeeType: data.get("attendeeType"),
          educationLevel: data.get("educationLevel"),
          eventSession: data.get("eventSession"),
          contactConsent: data.get("contactConsent") === "on",
          message: data.get("message"),
          attribution: readAttribution(),
        }),
      });
      const result = (await response.json()) as LeadResponse;
      if (!response.ok) {
        setErrors({
          ...(result.error?.fieldErrors ?? {}),
          form:
            result.error?.message ??
            "We couldn’t complete your registration. Please try again.",
        });
        return;
      }
      if (!result.submissionReference || !result.redirectTo) {
        setErrors({ form: "We couldn’t confirm your registration. Please try again." });
        return;
      }
      sessionStorage.setItem(
        "ow:lastEventRegistrationReference",
        result.submissionReference,
      );
      window.location.assign(result.redirectTo);
    } catch {
      setErrors({
        form: "We couldn’t connect right now. Please check your connection and try again.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="ntu-registration-form" onSubmit={submit} noValidate>
      <div>
        <p className="ntu-form-kicker">Free registration · Limited seats</p>
        <h2>Reserve your seat</h2>
        <p>Choose one session. Our team will contact you with confirmation and venue details.</p>
      </div>

      <label>
        Full name
        <input name="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </label>

      <div className="ntu-field-row">
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
        <label>
          Phone number
          <input name="phone" type="tel" autoComplete="tel" required aria-invalid={Boolean(errors.phone)} />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </label>
      </div>

      <fieldset>
        <legend>I am registering as</legend>
        <div className="ntu-choice-grid ntu-choice-grid-small">
          <label><input name="attendeeType" type="radio" value="student" required /> <span>Student</span></label>
          <label><input name="attendeeType" type="radio" value="parent" required /> <span>Parent</span></label>
        </div>
        {errors.attendeeType && <span className="field-error">{errors.attendeeType}</span>}
      </fieldset>

      <label>
        Current education level
        <select name="educationLevel" defaultValue="" required aria-invalid={Boolean(errors.educationLevel)}>
          <option value="" disabled>Select one</option>
          <option value="class_11_12">Class 11 or 12</option>
          <option value="undergraduate">Undergraduate student</option>
          <option value="postgraduate">Postgraduate student</option>
          <option value="working_professional">Working professional</option>
          <option value="other">Other</option>
        </select>
        {errors.educationLevel && <span className="field-error">{errors.educationLevel}</span>}
      </label>

      <fieldset>
        <legend>Choose your session</legend>
        <div className="ntu-choice-grid">
          {ntuEvent.sessions.map((session) => (
            <label key={session.value}>
              <input name="eventSession" type="radio" value={session.value} required />
              <span>{session.label}</span>
            </label>
          ))}
        </div>
        {errors.eventSession && <span className="field-error">{errors.eventSession}</span>}
      </fieldset>

      <label>
        What would you like to ask the NTU delegates? <span className="ntu-optional">Optional</span>
        <textarea name="message" rows={3} maxLength={1500} aria-invalid={Boolean(errors.message)} />
        {errors.message && <span className="field-error">{errors.message}</span>}
      </label>

      <label className="ntu-consent">
        <input name="contactConsent" type="checkbox" required />
        <span>I’d like the One Window team to contact me about this event.</span>
      </label>
      {errors.contactConsent && <span className="field-error">{errors.contactConsent}</span>}

      {errors.form && <p className="form-error" role="alert">{errors.form}</p>}
      <button className="ntu-submit" disabled={pending}>
        {pending ? <><LoaderCircle className="spin" size={18} /> Registering…</> : <>Reserve my seat <ArrowRight size={18} /></>}
      </button>
      <p className="ntu-privacy">Your details are used to manage this registration and related event follow-up.</p>
    </form>
  );
}
