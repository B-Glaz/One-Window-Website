"use client";

import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const phone = { label: "Call", href: "tel:+919154898944" };

/**
 * On phones: a slim "Free consultation" bar appears once the hero has scrolled away,
 * and hides whenever an enquiry form is on screen. Landing pages have their own bar.
 */
export function MobileCallBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  // Landing and country pages have their own call bar.
  const ownBar = /^\/(landingpage|countries)\/./.test(pathname) || pathname.startsWith("/keystatic");

  useEffect(() => {
    if (ownBar) return;
    const update = () => {
      const formInView = [...document.querySelectorAll(".zoho-form-shell, form")].some((el) => {
        const box = el.getBoundingClientRect();
        return box.top < innerHeight && box.bottom > 0;
      });
      setShow(scrollY > innerHeight * 0.8 && !formInView);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [ownBar, pathname]);

  // While the bar shows, the page gets room at the bottom so the bar never covers content.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-callbar", show && !ownBar);
    return () => {
      document.documentElement.removeAttribute("data-callbar");
    };
  }, [show, ownBar]);

  if (ownBar) return null;
  return (
    <aside className="mobile-call-bar" data-show={show || undefined} aria-label="Talk to a counsellor" aria-hidden={!show}>
      <a href={phone.href} tabIndex={show ? 0 : -1}><Phone size={17} aria-hidden="true" /> {phone.label}</a>
      <Link href="/#consultation" tabIndex={show ? 0 : -1}>Free consultation <ArrowRight size={16} aria-hidden="true" /></Link>
    </aside>
  );
}
