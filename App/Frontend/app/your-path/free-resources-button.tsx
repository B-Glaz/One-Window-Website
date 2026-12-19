"use client";

import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./your-path.module.css";

/** Phones only: a small floating button that jumps to the guides, gone once they are on screen. */
export function FreeResourcesButton() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const target = document.getElementById("free-resources");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShow(!entry.isIntersecting && entry.boundingClientRect.top > 0),
      { rootMargin: "0px 0px -30% 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <a className={styles.jump} href="#free-resources" data-show={show || undefined}>
      Free resources <ArrowDown aria-hidden="true" size={16} />
    </a>
  );
}
