import Link from "@/app/lib/page-link";
import { ArrowRight, Sparkles } from "lucide-react";

export function PremiumTeaser({ text }: { text: string }) {
  return (
    <aside className="premium-teaser">
      <div className="shell premium-teaser-inner">
        <Sparkles aria-hidden="true" size={24} strokeWidth={1.7} />
        <p>{text}</p>
        <Link href="/premium">Explore Premium Mentorship <ArrowRight aria-hidden="true" size={17} /></Link>
      </div>
    </aside>
  );
}
