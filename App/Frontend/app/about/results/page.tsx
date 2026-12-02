import { permanentRedirect } from "next/navigation";

// An early draft of Our Results; the finished page lives at /about/our-results.
export default function ResultsRedirect() {
  permanentRedirect("/about/our-results");
}
