import { threePrinciples } from "@/content/site";

export function ThreePrinciples() {
  return (
    <section className="py-24 border-t border-mist/60 bg-mist/20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-serif text-2xl md:text-3xl text-ink mb-16 text-center">
          三大原则
        </h2>
        <div className="grid md:grid-cols-3 gap-12">
          {threePrinciples.map((p) => (
            <div key={p.title} className="text-center md:text-left">
              <h3 className="font-serif text-3xl text-bamboo mb-4">{p.title}</h3>
              <p className="text-stone text-sm leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
