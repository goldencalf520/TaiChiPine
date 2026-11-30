import Image from "next/image";
import Link from "next/link";
import { founder } from "@/content/founder";
import { zeroInjuryPrinciples } from "@/content/site";

export function FounderSection() {
  return (
    <section className="py-24 border-t border-mist/60">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="relative aspect-[2/3] overflow-hidden rounded-sm border border-mist/60 bg-mist/40 mb-6">
              <Image
                src={founder.photo.src}
                alt={founder.photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 440px"
                className="object-cover object-center"
              />
            </div>
            <h2 className="font-serif text-2xl text-ink">{founder.name}</h2>
            <p className="text-sm text-stone mt-1">{founder.title}</p>
          </div>

          <div>
            <div className="space-y-8 mb-12">
              {founder.narratives.map((n) => (
                <div key={n.theme}>
                  <h3 className="font-serif text-lg text-bamboo mb-2">{n.theme}</h3>
                  <p className="text-sm text-stone leading-relaxed mb-2">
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

            <div className="border border-bamboo/30 rounded-sm p-6 bg-bamboo/5">
              <h3 className="font-serif text-lg text-ink mb-4">
                零损伤教学准则
              </h3>
              <ul className="space-y-3">
                {zeroInjuryPrinciples.slice(0, 3).map((p) => (
                  <li key={p.title} className="text-sm">
                    <span className="text-ink font-medium">{p.title}</span>
                    <span className="text-stone"> — {p.description}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="inline-block mt-4 text-sm text-bamboo hover:text-ink transition-colors"
              >
                了解完整准则 →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
