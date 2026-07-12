import { painPoints } from "@/content/site";

export function PainPoints() {
  return (
    <section className="py-24 border-t border-mist/60">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-serif text-2xl md:text-3xl text-ink mb-4">
          你是不是也这样？
        </h2>
        <p className="text-stone mb-12 max-w-lg">
          如果以下任何一条说中了你的感受，松身功可能是适合你的起点。
        </p>
        <ul className="space-y-6">
          {painPoints.map((point, i) => (
            <li
              key={point}
              className="flex gap-4 items-start animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <span className="font-serif text-bamboo text-lg shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-ink text-lg">{point}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
