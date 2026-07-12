"use client";

import Link from "next/link";
import { useState } from "react";
import { techniques } from "@/content/techniques";
import { cn } from "@/lib/utils";

const categoryColors = {
  养: "text-bamboo border-bamboo/30",
  练: "text-ink border-ink/20",
  调: "text-stone border-stone/30",
};

export function SystemDiagram() {
  const [active, setActive] = useState<string | null>(null);

  const byCategory = {
    养: techniques.filter((t) => t.category === "养"),
    练: techniques.filter((t) => t.category === "练"),
    调: techniques.filter((t) => t.category === "调"),
  };

  return (
    <section className="py-24 border-t border-mist/60">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-serif text-2xl md:text-3xl text-ink mb-4">
          功法体系
        </h2>
        <p className="text-stone mb-16 max-w-lg">
          以「松身功」为核心，养、练、调三条路径，层层深入。
        </p>

        <div className="flex flex-col items-center mb-12">
          <Link
            href="/system/songshen"
            className="group px-8 py-4 border-2 border-bamboo rounded-sm text-center hover:bg-bamboo/5 transition-colors duration-500"
            onMouseEnter={() => setActive("songshen")}
            onMouseLeave={() => setActive(null)}
          >
            <p className="font-serif text-2xl text-ink group-hover:text-bamboo transition-colors">
              松身功
            </p>
            <p className="text-sm text-stone mt-1">核心 · 总纲 · 入口</p>
          </Link>
          <div className="w-px h-8 bg-bamboo/40" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {(["养", "练", "调"] as const).map((cat) => (
            <div key={cat} className="text-center">
              <div
                className={cn(
                  "inline-block px-4 py-1 border rounded-full text-sm mb-6",
                  categoryColors[cat]
                )}
              >
                「{cat}」· {cat === "养" ? "静 · 内" : cat === "练" ? "动 · 外" : "息 · 中"}
              </div>
              <ul className="space-y-3">
                {byCategory[cat].map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/system/${t.slug}`}
                      className={cn(
                        "block px-4 py-3 border border-mist/60 rounded-sm text-sm hover:border-bamboo hover:bg-bamboo/5 transition-all duration-500",
                        active === t.slug && "border-bamboo bg-bamboo/5"
                      )}
                      onMouseEnter={() => setActive(t.slug)}
                      onMouseLeave={() => setActive(null)}
                    >
                      <span className="text-ink font-medium">{t.name}</span>
                      {active === t.slug && (
                        <p className="text-stone text-xs mt-1 animate-fade-up">
                          {t.tagline}
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/system"
            className="text-sm text-bamboo hover:text-ink transition-colors"
          >
            查看完整体系 →
          </Link>
        </div>
      </div>
    </section>
  );
}
