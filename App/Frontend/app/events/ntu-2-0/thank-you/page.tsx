import type { Metadata } from "next";
import { Footer } from "../../../components/footer";
import { Navigation } from "../../../components/navigation";
import styles from "../ntu-event.module.css";
import { EventConfirmation } from "./confirmation";

export const metadata: Metadata = {
  title: "NTU 2.0 Registration | One Window",
  description: "Check the status of your NTU 2.0 event registration.",
  robots: { index: false, follow: false },
};

export default function NtuEventThankYouPage() {
  return (
    <main className={styles.page}>
      <Navigation />
      <section className={styles.confirmationPage}>
        <EventConfirmation />
      </section>
      <Footer />
    </main>
  );
}
