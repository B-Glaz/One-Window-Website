import Link from "@/app/lib/page-link";
import { CheckCircle2 } from "lucide-react";
import { Footer } from "../components/footer";
import { Navigation } from "../components/navigation";
import "./thank-you.css"; // rules only this component uses, split out of globals.css
export default function ThankYou() {
  return (
    <main>
      <Navigation />
      <section className="thank-you section-pad">
        <div className="glass thank-you-card">
          <CheckCircle2 size={52} />
          <h1>Thank you. Your next step starts here.</h1>
          <p>
            Our team will review your enquiry and get in touch using the details
            you submitted.
          </p>
          <Link className="button button-primary" href="/">
            Return to homepage
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export const metadata = {
  title: "Thank You | One Window",
  description: "We have received your request. A One Window advisor will be in touch soon.",
};
