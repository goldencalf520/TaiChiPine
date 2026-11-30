import Image from "next/image";
import type { Metadata } from "next";
import { founder } from "@/content/founder";
import { zeroInjuryPrinciples, threePrinciples } from "@/content/site";

export const metadata: Metadata = {
  title: "关于",
  description:
    "了解太极瑜伽松身功的教学理念、创始人施闰怀，以及零损伤教学准则。",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-16">
        <h1 className="font-serif text-3xl md:text-4xl text-ink mb-4">关于</h1>
        <p className="text-stone leading-relaxed">
          太极瑜伽松身功，是以「松」为核心方法论的东方身心训练体系。
          不追求招式的花哨，专注帮助都市人找到一种低强度、可持续、不受伤的练习方式。
        </p>
      </header>

      <section className="mb-16">
        <div className="grid gap-8 md:grid-cols-[17rem_minmax(0,1fr)] md:items-start md:gap-10">
          <figure className="w-full max-w-sm md:max-w-none">
            <div className="relative aspect-[2/3] overflow-hidden rounded-sm border border-mist/60 bg-mist/40">
              <Image
                src={founder.photo.src}
                alt={founder.photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 272px"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 text-xs text-stone/70">
              {founder.photo.caption}
            </figcaption>
          </figure>
          <div>
            <h2 className="font-serif text-2xl text-ink mb-2">{founder.name}</h2>
            <p className="text-sm text-stone mb-6">{founder.title}</p>
            <p className="text-stone leading-relaxed whitespace-pre-line">
              {founder.bio}
            </p>
          </div>
        </div>

        <div className="mt-12 space-y-8">
          {founder.narratives.map((n) => (
            <div key={n.theme}>
              <h3 className="font-serif text-lg text-bamboo mb-2">{n.theme}</h3>
              <p className="text-stone text-sm leading-relaxed mb-3">
                {n.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {n.credentials.map((c) => (
                  <span
                    key={c}
                    className="text-xs px-2 py-1 bg-mist/60 text-stone rounded-sm"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="font-serif text-2xl text-ink mb-8">教学理念</h2>
        <div className="space-y-8">
          {threePrinciples.map((p) => (
            <div key={p.title}>
              <h3 className="font-serif text-xl text-bamboo mb-2">{p.title}</h3>
              <p className="text-stone text-sm leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-ink mb-8">零损伤教学准则</h2>
        <p className="text-stone text-sm mb-8 leading-relaxed">
          养生课最大的恐惧是「练伤了」。以下准则是公开的产品承诺，由创始人的红十字会救护师资与山地救援背景背书。
        </p>
        <div className="space-y-6">
          {zeroInjuryPrinciples.map((p, i) => (
            <div key={p.title} className="flex gap-4">
              <span className="font-serif text-bamboo shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-ink font-medium">{p.title}</p>
                <p className="text-stone text-sm mt-1">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
