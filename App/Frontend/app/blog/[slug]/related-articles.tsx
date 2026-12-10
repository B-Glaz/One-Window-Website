import Link from "@/app/lib/page-link";
import { ArrowRight } from "lucide-react";
import type { BlogArticle } from "../../lib/content/blog";
import styles from "./related-articles.module.css";

/** Three more articles to read next: same topic first, then the newest others. */
export function relatedTo(article: BlogArticle, all: BlogArticle[], count = 3): BlogArticle[] {
  const others = all.filter((other) => other.slug !== article.slug);
  return [...others.filter((other) => other.tag === article.tag), ...others.filter((other) => other.tag !== article.tag)].slice(0, count);
}

export function RelatedArticles({ articles }: { articles: BlogArticle[] }) {
  if (!articles.length) return null;
  return (
    <section className={styles.related} aria-labelledby="related-title">
      <div className="shell">
        <h2 id="related-title">Read next</h2>
        <ul className={styles.list}>
          {articles.map((article) => (
            <li key={article.slug}>
              <Link href={`/blog/${article.slug}`}>
                <span className={styles.tag}>{article.tag}</span>
                <strong>{article.title}</strong>
                <span className={styles.more}>Read article <ArrowRight size={15} aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
