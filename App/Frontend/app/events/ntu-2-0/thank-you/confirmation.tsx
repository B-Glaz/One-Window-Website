"use client";

import Link from "@/app/lib/page-link";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { useSyncExternalStore } from "react";

function subscribe() {
  return () => undefined;
}

function getConfirmationSnapshot() {
  const reference = new URLSearchParams(window.location.search).get("ref");
  const stored = sessionStorage.getItem("ow:lastEventRegistrationReference");
  return Boolean(reference && stored && reference === stored);
}

export function EventConfirmation() {
  const confirmed = useSyncExternalStore(
    subscribe,
    getConfirmationSnapshot,
    () => null,
  );

  if (confirmed === null)
    return <div className="ntu-confirmation-card" aria-live="polite">Checking your registration…</div>;

  if (!confirmed) {
    return (
      <div className="ntu-confirmation-card">
        <CircleAlert size={48} />
        <p className="ntu-confirmation-kicker">Registration not confirmed</p>
        <h1>Start from the event page.</h1>
        <p>We could not verify a completed registration in this browser. No seat has been reserved from this page visit.</p>
        <Link className="ntu-confirmation-action" href="/events/ntu-2-0#register">Register for NTU 2.0</Link>
      </div>
    );
  }

  return (
    <div className="ntu-confirmation-card">
      <CheckCircle2 size={52} />
      <p className="ntu-confirmation-kicker">Registration received</p>
      <h1>Your conversation starts here.</h1>
      <p>The One Window team will contact you to confirm your session and share the Hyderabad venue details. Your preferred date is not a final seat confirmation until that follow-up is complete.</p>
      <div className="ntu-confirmation-steps">
        <span>1</span><p><strong>Watch for our WhatsApp message or call.</strong><br />We will use the details you submitted.</p>
        <span>2</span><p><strong>Confirm your attendance.</strong><br />Reply promptly so the seat can be held for you.</p>
        <span>3</span><p><strong>Bring your questions.</strong><br />Write down what you want to ask the NTU delegates.</p>
      </div>
      <Link className="ntu-confirmation-action" href="/">Return to One Window</Link>
    </div>
  );
}
