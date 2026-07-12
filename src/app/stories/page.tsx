import type { Metadata } from "next";
import { testimonials } from "@/content/testimonials";

export const metadata: Metadata = {
  title: "学员反馈",
  description: "真实学员故事与练习反馈，不夸大。",
};

export default function StoriesPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-16">
        <h1 className="font-serif text-3xl md:text-4xl text-ink mb-4">
          学员反馈
        </h1>
        <p className="text-stone">
          真实反馈，带前后对比描述。我们不做「7 天治愈」式的承诺，只分享真实的练习体验。
        </p>
      </header>

      <div className="space-y-12">
        {testimonials.map((t) => (
          <article
            key={t.id}
            className="border border-mist/60 rounded-sm p-8"
          >
            <blockquote className="font-serif text-xl text-ink mb-6">
              「{t.quote}」
            </blockquote>
            <div className="space-y-3 text-sm text-stone">
              <p className="text-ink font-medium">
                {t.name} · {t.age} 岁 · {t.occupation}
              </p>
              <div>
                <p className="text-stone/60 mb-1">练习之前</p>
                <p>{t.before}</p>
              </div>
              <div>
                <p className="text-stone/60 mb-1">练习之后</p>
                <p>{t.after}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
