"use client";

import { useEffect, useState } from "react";
import styles from "./offline-support.module.css";

type Connection = "online" | "offline" | "back";

/**
 * Registers the offline worker (public/sw.js) once the page is idle (production builds only), and
 * shows a small notice while the connection is down. The full offline screen is public/offline.html,
 * which the worker shows for pages that aren't saved on this device.
 */
export function OfflineSupport() {
  const [connection, setConnection] = useState<Connection>("online");

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    const register = () => navigator.serviceWorker.register("/sw.js").catch(() => {});
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  }, []);

  useEffect(() => {
    let timer: number | undefined;
    const offline = () => { window.clearTimeout(timer); setConnection("offline"); };
    const online = () => {
      setConnection((now) => (now === "offline" ? "back" : now));
      timer = window.setTimeout(() => setConnection("online"), 2600);
    };
    if (!navigator.onLine) offline();
    window.addEventListener("offline", offline);
    window.addEventListener("online", online);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("offline", offline);
      window.removeEventListener("online", online);
    };
  }, []);

  return (
    <div className={styles.notice} data-state={connection} role="status" aria-live="polite">
      {connection !== "online" && (
        <>
          <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
            <path className={`${styles.bar} ${styles.b3}`} d="M3.5 9.5a12.5 12.5 0 0 1 17 0" />
            <path className={`${styles.bar} ${styles.b2}`} d="M6.8 13a8 8 0 0 1 10.4 0" />
            <circle className={styles.bar} cx="12" cy="17" r="1.6" />
            <path className={styles.slash} d="M5 20 19 5" />
          </svg>
          <span className={styles.text}>
            {connection === "offline" ? (
              <>
                <strong>You&rsquo;re offline.</strong> Pages you&rsquo;ve opened still work.
              </>
            ) : (
              <strong>Back online</strong>
            )}
          </span>
        </>
      )}
    </div>
  );
}
