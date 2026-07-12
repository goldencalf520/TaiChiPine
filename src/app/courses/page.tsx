import Link from "next/link";
import type { Metadata } from "next";
import { courses, levelLabels } from "@/content/courses";

export const metadata: Metadata = {
  title: "课程",
  description:
    "从免费松身七日到系统基础班、专项课与进阶课，循序渐进，低强度可持续。",
};

export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-16">
        <h1 className="font-serif text-3xl md:text-4xl text-ink mb-4">课程</h1>
        <p className="text-stone max-w-2xl">
          从 L0 免费体验到 L3 进阶，每一层都明确「适合谁 / 不适合谁」。不追求大而全，只提供能真正练下去的路径。
        </p>
      </header>

      <div className="space-y-6">
        {courses.map((course) => (
          <Link
            key={course.slug}
            href={`/courses/${course.slug}`}
            className="group flex flex-col md:flex-row md:items-center justify-between gap-4 border border-mist/60 rounded-sm p-6 hover:border-bamboo transition-colors duration-500"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs px-2 py-0.5 bg-bamboo/10 text-bamboo rounded-sm">
                  {levelLabels[course.level]}
                </span>
                <span className="text-xs text-stone">{course.format}</span>
              </div>
              <h2 className="font-serif text-xl text-ink group-hover:text-bamboo transition-colors">
                {course.title}
              </h2>
              <p className="text-sm text-stone mt-1">{course.tagline}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-ink font-medium">{course.price}</p>
              <p className="text-xs text-stone mt-1">
                {course.durationWeeks} 周 · {course.sessionDuration}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
