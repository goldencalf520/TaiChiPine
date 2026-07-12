import Link from "next/link";
import type { Metadata } from "next";
import { techniques } from "@/content/techniques";

export const metadata: Metadata = {
  title: "功法体系",
  description:
    "以松身功为核心，养、练、调三条路径，整合活骨功、易筋经、八段锦、武当太极、八卦掌与瑜伽调息。",
};

export default function SystemPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-16">
        <h1 className="font-serif text-3xl md:text-4xl text-ink mb-4">功法体系</h1>
        <p className="text-stone max-w-2xl leading-relaxed">
          市面上的瑜伽站点普遍是「体式库 + 课表」；传统武术站点普遍是「门派叙事 +
          视频堆砌」。本体系以「松」作为方法论主线——不是招式的拼盘，而是以松贯穿的一条训练路径。
        </p>
      </header>

      <div className="mb-16 p-8 border-2 border-bamboo/30 rounded-sm text-center bg-bamboo/5">
        <Link href="/system/songshen" className="group">
          <h2 className="font-serif text-2xl text-ink group-hover:text-bamboo transition-colors">
            松身功
          </h2>
          <p className="text-sm text-stone mt-2">核心 · 总纲 · 入口</p>
          <p className="text-stone mt-4 max-w-md mx-auto text-sm">
            一切训练从「卸掉多余的力」开始。松身功是入口，也是贯穿所有功法的主线。
          </p>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {(["养", "练", "调"] as const).map((cat) => {
          const items = techniques.filter(
            (t) => t.category === cat && t.slug !== "songshen"
          );
          const subtitle =
            cat === "养" ? "静 · 内" : cat === "练" ? "动 · 外" : "息 · 中";

          return (
            <div key={cat}>
              <h3 className="font-serif text-lg text-bamboo mb-1">
                「{cat}」{subtitle}
              </h3>
              <ul className="mt-6 space-y-4">
                {items.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/system/${t.slug}`}
                      className="group block border border-mist/60 rounded-sm p-4 hover:border-bamboo transition-colors duration-500"
                    >
                      <p className="font-medium text-ink group-hover:text-bamboo transition-colors">
                        {t.name}
                      </p>
                      <p className="text-sm text-stone mt-1">{t.tagline}</p>
                      <p className="text-xs text-stone/60 mt-2">{t.layer}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
