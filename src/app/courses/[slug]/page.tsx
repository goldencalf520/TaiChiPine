import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCourse, courses, levelLabels } from "@/content/courses";
import { SafetyNotice } from "@/components/SafetyNotice";
import { founder } from "@/content/founder";
import { Button } from "@/components/Button";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "未找到" };
  return {
    title: course.title,
    description: course.summary,
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  return (
    <>
      <div className="mx-auto max-w-3xl px-6 py-16 pb-32">
        <nav className="text-sm text-stone mb-8">
          <Link href="/courses" className="hover:text-bamboo transition-colors">
            课程
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{course.title}</span>
        </nav>

        <header className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs px-2 py-1 bg-bamboo/10 text-bamboo rounded-sm">
              {levelLabels[course.level]}
            </span>
            <span className="text-xs text-stone">{course.format}</span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl text-ink mb-3">
            {course.title}
          </h1>
          <p className="text-lg text-stone">{course.tagline}</p>
          <p className="text-stone mt-4">{course.summary}</p>
        </header>

        <div className="prose-content space-y-10">
          <section>
            <h2>适合谁</h2>
            <ul className="text-stone">
              {course.targetAudience.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>不适合谁</h2>
            <ul className="text-stone">
              {course.notFor.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>课表大纲</h2>
            <div className="space-y-3">
              {course.syllabus.map((week) => (
                <div
                  key={week.week}
                  className="flex justify-between items-start border-b border-mist/60 pb-3"
                >
                  <span className="text-ink text-sm">{week.theme}</span>
                  <span className="text-xs text-stone shrink-0 ml-4">
                    {week.duration}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>你会得到什么</h2>
            <ul className="text-stone">
              {course.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>器材与场地</h2>
            <ul className="text-stone">
              {course.equipment.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </section>

          <SafetyNotice items={course.contraindications} />

          <section>
            <h2>老师介绍</h2>
            <p className="text-stone">{founder.bio}</p>
          </section>

          {course.faq.length > 0 && (
            <section>
              <h2>常见问题</h2>
              <div className="space-y-4">
                {course.faq.map((f) => (
                  <div key={f.q}>
                    <p className="text-ink font-medium text-sm">{f.q}</p>
                    <p className="text-stone text-sm mt-1">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-paper/95 backdrop-blur-sm border-t border-mist/60 py-4 z-30">
        <div className="mx-auto max-w-3xl px-6 flex items-center justify-between">
          <div>
            <p className="font-serif text-lg text-ink">{course.price}</p>
            {course.priceNote && (
              <p className="text-xs text-stone">{course.priceNote}</p>
            )}
          </div>
          <Button
            href={
              course.slug === "free-7days" ? "/free-7days" : "/contact"
            }
          >
            {course.price === "免费" ? "立即开始" : "咨询报名"}
          </Button>
        </div>
      </div>
    </>
  );
}
