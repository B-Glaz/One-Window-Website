import { permanentRedirect } from "next/navigation";

// An early draft of Our Story; the finished page lives at /about/ourstory.
export default function StoryRedirect() {
  permanentRedirect("/about/ourstory");
}
