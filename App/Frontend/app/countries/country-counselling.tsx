"use client";

import { useOverlayState } from "../lib/use-url-state";
import { ArrowRight, X } from "lucide-react";
import { ZohoContactForm } from "../components/zoho-contact-form";
import "./country-counselling.css"; // rules only this component uses, split out of globals.css

type CounsellingProps = {
  country: string;
  id?: string;
  title?: string;
  description?: string;
};

export function CountryCounselling({
  country,
  id = "country-counselling",
  title = "Book free counselling",
  description = "Tell us where you want to go and our team will help you make the next move with clarity.",
}: CounsellingProps) {
  // ?form=open shows the larger form window (no form values ever go in the URL); Back closes it.
  const modal = useOverlayState("form");
  const modalOpen = modal.isOpen;
  const setModalOpen = (next: boolean) => (next ? modal.open() : modal.close());

  return (
    <>
      <section className="country-counselling" id={id}>
        <div className="country-counselling-copy">
          <h2>{title}</h2>
          <p>{description}</p>
          <button
            className="country-counselling-modal-button"
            onClick={() => setModalOpen(true)}
            type="button"
          >
            Open in a larger window <ArrowRight size={16} />
          </button>
        </div>
        <div className="country-counselling-form">
          <ZohoContactForm country={country} />
        </div>
      </section>

      {modalOpen ? (
        <div className="country-form-modal" role="presentation">
          <button
            aria-label="Close counselling form"
            className="country-form-modal-backdrop"
            onClick={() => setModalOpen(false)}
            type="button"
          />
          <div
            aria-modal="true"
            className="country-form-modal-card"
            role="dialog"
          >
            <button
              aria-label="Close counselling form"
              className="country-form-modal-close"
              onClick={() => setModalOpen(false)}
              type="button"
            >
              <X size={19} />
            </button>
            <ZohoContactForm country={country} />
          </div>
        </div>
      ) : null}
    </>
  );
}
