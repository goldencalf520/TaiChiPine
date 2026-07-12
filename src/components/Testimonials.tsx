import { testimonials } from "@/content/testimonials";
import Link from "next/link";

export function Testimonials() {
  return (
    <section className="py-24 border-t border-mist/60">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-serif text-2xl md:text-3xl text-ink mb-4">
          学员故事
        </h2>
        <p className="text-stone mb-12">真实反馈，不夸大。</p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <article
              key={t.id}
              className="border border-mist/60 rounded-sm p-6 flex flex-col"
            >
              <blockquote className="font-serif text-ink text-lg mb-6 flex-1">
                「{t.quote}」
              </blockquote>
              <div className="text-sm text-stone space-y-2 border-t border-mist/60 pt-4">
                <p className="text-ink">
                  {t.name} · {t.age} 岁 · {t.occupation}
                </p>
                <p>
                  <span className="text-stone/60">之前：</span>
                  {t.before}
                </p>
                <p>
                  <span className="text-stone/60">之后：</span>
                  {t.after}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/stories"
            className="text-sm text-bamboo hover:text-ink transition-colors"
          >
            查看更多学员故事 →
          </Link>
        </div>
      </div>
    </section>
  );
}
