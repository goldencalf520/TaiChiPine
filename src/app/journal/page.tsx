import Link from "next/link";
import type { Metadata } from "next";
import { journalArticles } from "@/content/journal";

export const metadata: Metadata = {
  title: "功法笔记",
  description:
    "关于久坐放松、传统功法区别、练习安全的深度文章，真正解决问题，自然引出对应功法与课程。",
};

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-16">
        <h1 className="font-serif text-3xl md:text-4xl text-ink mb-4">
          功法笔记
        </h1>
        <p className="text-stone">
          每篇文章真正解决问题，然后自然引出对应功法与课程。
        </p>
      </header>

      <div className="space-y-8">
        {journalArticles.map((article) => (
          <article
            key={article.slug}
            className="border-b border-mist/60 pb-8 last:border-0"
          >
            <Link href={`/journal/${article.slug}`} className="group">
              <time className="text-xs text-stone">{article.date}</time>
              <h2 className="font-serif text-xl text-ink group-hover:text-bamboo transition-colors mt-1 mb-2">
                {article.title}
              </h2>
              <p className="text-sm text-stone">{article.excerpt}</p>
              <p className="text-xs text-stone/60 mt-2">{article.readTime}</p>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
