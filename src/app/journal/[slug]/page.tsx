import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticle, journalArticles } from "@/content/journal";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return journalArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "未找到" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

function renderMarkdown(content: string) {
  return content.split("\n\n").map((block, i) => {
    if (block.startsWith("## ")) {
      return (
        <h2 key={i} className="font-serif text-xl text-ink mt-10 mb-4">
          {block.replace("## ", "")}
        </h2>
      );
    }
    if (block.startsWith("- ")) {
      const items = block.split("\n").filter((l) => l.startsWith("- "));
      return (
        <ul key={i} className="list-disc pl-5 space-y-1 text-stone mb-4">
          {items.map((item) => (
            <li key={item}>{item.replace("- ", "")}</li>
          ))}
        </ul>
      );
    }
    if (block.startsWith("|")) {
      const rows = block.split("\n").filter((r) => !r.includes("---"));
      return (
        <div key={i} className="overflow-x-auto mb-4">
          <table className="w-full text-sm text-stone border border-mist/60">
            <tbody>
              {rows.map((row) => {
                const cells = row.split("|").filter(Boolean);
                return (
                  <tr key={row} className="border-b border-mist/60">
                    {cells.map((cell) => (
                      <td key={cell} className="px-4 py-2">
                        {cell.trim()}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
    }

    const withLinks = block.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" class="text-bamboo hover:text-ink transition-colors">$1</a>'
    );

    return (
      <p
        key={i}
        className="text-stone mb-4 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: withLinks }}
      />
    );
  });
}

export default async function JournalArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <nav className="text-sm text-stone mb-8">
        <Link href="/journal" className="hover:text-bamboo transition-colors">
          功法笔记
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{article.title}</span>
      </nav>

      <header className="mb-12">
        <time className="text-xs text-stone">{article.date}</time>
        <h1 className="font-serif text-3xl md:text-4xl text-ink mt-2 mb-4">
          {article.title}
        </h1>
        <p className="text-stone">{article.excerpt}</p>
        <p className="text-xs text-stone/60 mt-2">{article.readTime}</p>
      </header>

      <div className="prose-content">{renderMarkdown(article.content)}</div>
    </article>
  );
}
