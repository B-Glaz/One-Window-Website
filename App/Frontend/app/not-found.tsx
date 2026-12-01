import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "./components/footer";
import { Navigation } from "./components/navigation";
import { DraggableStamp } from "./not-found-stamp";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Lost in transit | One Window",
  robots: { index: false },
};

/** 404: a boarding pass for a page that never left the gate. */
export default function NotFound() {
  return (
    <main className={styles.page}>
      <Navigation />
      <section className={styles.stage} aria-labelledby="lost-title">
        <div className={styles.pass}>
          <div className={styles.main}>
            <p className={styles.airline}>One Window · Boarding pass</p>
            <h1 id="lost-title">Lost in transit.</h1>
            <p className={styles.lede}>This page missed its flight. The link may be old, or the address may have a typo.</p>
            <dl className={styles.route}>
              <div><dt>From</dt><dd>Here</dd></div>
              <div className={styles.flightPath} aria-hidden="true"><span /></div>
              <div><dt>To</dt><dd>Somewhere useful</dd></div>
            </dl>
            <div className={styles.actions}>
              <Link className="button button-primary" href="/">Back to the homepage</Link>
              <Link className={styles.secondary} href="/countries">Browse destinations</Link>
            </div>
          </div>
          <div className={styles.stub} aria-hidden="true">
            <span>Gate</span>
            <strong>404</strong>
            <span>Seat</span>
            <strong>Any</strong>
            <div className={styles.barcode} />
          </div>
          <DraggableStamp className={styles.stamp} />
        </div>
      </section>
      <Footer />
    </main>
  );
}
