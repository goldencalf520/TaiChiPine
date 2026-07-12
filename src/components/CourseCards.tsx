import Link from "next/link";
import { courses, levelLabels } from "@/content/courses";

export function CourseCards() {
  const featured = courses.filter((c) => c.featured);

  return (
    <section className="py-24 border-t border-mist/60 bg-mist/20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-serif text-2xl md:text-3xl text-ink mb-4">课程</h2>
        <p className="text-stone mb-12">从免费体验到系统学习，循序渐进。</p>

        <div className="grid md:grid-cols-2 gap-8">
          {featured.map((course) => (
            <Link
              key={course.slug}
              href={`/courses/${course.slug}`}
              className="group border border-mist/60 rounded-sm p-8 bg-paper hover:border-bamboo transition-colors duration-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs px-2 py-1 bg-bamboo/10 text-bamboo rounded-sm">
                  {levelLabels[course.level]}
                </span>
                {course.price === "免费" && (
                  <span className="text-xs px-2 py-1 bg-cinnabar/10 text-cinnabar rounded-sm">
                    免费
                  </span>
                )}
              </div>
              <h3 className="font-serif text-xl text-ink group-hover:text-bamboo transition-colors mb-2">
                {course.title}
              </h3>
              <p className="text-sm text-stone mb-4">{course.tagline}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone">
                  {course.durationWeeks} 周 · {course.sessionDuration}
                </span>
                <span className="text-ink font-medium">{course.price}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/courses"
            className="text-sm text-bamboo hover:text-ink transition-colors"
          >
            查看全部课程 →
          </Link>
        </div>
      </div>
    </section>
  );
}
