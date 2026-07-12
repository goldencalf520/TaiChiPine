import { Button } from "./Button";
import { BambooBackground } from "./BambooBackground";
import { heroCopy } from "@/content/site";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center">
      <div className="absolute inset-0 bg-gradient-to-b from-mist/40 to-paper" />
      <BambooBackground />

      <div className="relative mx-auto max-w-5xl px-6 py-24 animate-fade-up">
        <p className="text-sm text-bamboo tracking-widest mb-6">太极瑜伽松身功</p>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-tight mb-8 max-w-2xl">
          {heroCopy.title}
        </h1>
        <p className="text-lg text-stone mb-4">{heroCopy.subtitle}</p>
        <div className="max-w-xl space-y-1 text-stone mb-12">
          {heroCopy.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="flex flex-wrap gap-4">
          <Button href="/free-7days">开始免费七日课</Button>
          <Button href="/system" variant="secondary">
            了解功法体系
          </Button>
        </div>
      </div>
    </section>
  );
}
