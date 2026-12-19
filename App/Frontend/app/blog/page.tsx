import Link from "@/app/lib/page-link";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "../components/footer";
import { MediaImage } from "../components/media-image";
import { Navigation } from "../components/navigation";
import { getAllArticles } from "../lib/content/blog";
import "./blog-list.css"; // rules only this component uses, split out of globals.css
export default async function BlogPage() {
  const posts = await getAllArticles();
  return (
    <main className="blog-page">
      <Navigation />
      <section className="blog-list">
        <div className="shell">
          <h1 className="blog-list-title">Ideas for your next move.</h1>
          <div className="blog-grid">
            {posts.map((article) => (
              <article className="blog-card" key={article.slug}>
                <div className="blog-image-slot">
                  <MediaImage
                    src={article.imageUrl}
                    alt={`${article.title} featured image`}
                    loading="lazy"
                  />
                </div>
                <div className="blog-card-body">
                  <span className="blog-tag">{article.tag}</span>
                  <h2>{article.title}</h2>
                  <p>
                    {article.intro.slice(0, 190)}
                    {article.intro.length > 190 ? "…" : ""}
                  </p>
                  <Link
                    className="blog-read-label"
                    href={`/blog/${article.slug}`}
                  >
                    Read article <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="blog-cta">
            <div>
              <h2>Talk through your options with a counsellor.</h2>
            </div>
            <Link className="button button-primary" href="/#consultation">
              Book free counselling <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export const metadata = {
  title: "Study Abroad Blog | One Window",
  description: "Guides, scholarships and admissions advice for studying abroad.",
};
