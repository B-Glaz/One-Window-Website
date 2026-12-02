import { permanentRedirect } from "next/navigation";

// An early draft of the About section; the finished page lives at /about/ourstory.
export default function AboutRedirect() {
  permanentRedirect("/about/ourstory");
}
