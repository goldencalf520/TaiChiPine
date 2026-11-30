import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTechnique, techniques } from "@/content/techniques";
import { SafetyNotice } from "@/components/SafetyNotice";
import { TechniqueGallery } from "@/components/TechniqueGallery";
import { Button } from "@/components/Button";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return techniques.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const technique = getTechnique(slug);
  if (!technique) return { title: "未找到" };
  return {
    title: technique.name,
    description: technique.summary,
  };
}

export default async function TechniquePage({ params }: Props) {
  const { slug } = await params;
  const technique = getTechnique(slug);
  if (!technique) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <nav className="text-sm text-stone mb-8">
        <Link href="/system" className="hover:text-bamboo transition-colors">
          功法体系
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{technique.name}</span>
      </nav>

      <header className="mb-12">
        <p className="text-sm text-bamboo mb-2">{technique.layer}</p>
        <h1 className="font-serif text-3xl md:text-4xl text-ink mb-3">
          {technique.name}
        </h1>
        <p className="text-lg text-stone">{technique.tagline}</p>
      </header>

      <div className="prose-content space-y-10">
        <section>
          <h2>源流</h2>
          <p className="text-stone">{technique.origin}</p>
        </section>

        <section>
          <h2>练什么</h2>
          <p className="text-stone">{technique.bodyLayer}</p>
        </section>

        <section>
          <h2>与「松」的关系</h2>
          <p className="text-stone">{technique.relationToSong}</p>
        </section>

        <section>
          <h2>概述</h2>
          <p className="text-stone">{technique.summary}</p>
        </section>

        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-6">
            <h2>核心动作演示</h2>
            <span className="text-xs text-stone/60">
              {technique.gallery.length} 个动作瞬间 · 课堂实拍
            </span>
          </div>
          <TechniqueGallery
            shots={technique.gallery}
            layout={technique.galleryLayout ?? "masonry"}
          />
          <p className="text-xs text-stone/60 mt-4">
            图片为课堂动作示意，完整跟练视频将在对应课程中提供。
          </p>
        </section>

        <section>
          <h2>常见错误</h2>
          <ul className="text-stone">
            {technique.commonMistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>

        <SafetyNotice items={technique.contraindications} />

        {technique.courseSlug && (
          <div className="pt-8 border-t border-mist/60">
            <p className="text-stone mb-4">想系统学习？</p>
            <Button
              href={
                technique.courseSlug === "free-7days"
                  ? "/free-7days"
                  : `/courses/${technique.courseSlug}`
              }
            >
              {technique.courseSlug === "free-7days"
                ? "开始免费七日课"
                : "查看对应课程"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
