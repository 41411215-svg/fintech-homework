"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import type { Course } from "@/lib/courses";
import { useProgress } from "./ProgressProvider";

export function CourseLessonsChecklist({ course }: { course: Course }) {
  const { isCompleted } = useProgress();

  const completedCount = course.lessons.filter((l) =>
    isCompleted(course.slug, l.slug)
  ).length;
  const pct =
    course.lessons.length > 0
      ? Math.round((completedCount / course.lessons.length) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">
            本課程目前進度
          </span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {completedCount}/{course.lessons.length} 堂 ({pct}%)
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {course.lessons.map((lesson) => {
          const done = isCompleted(course.slug, lesson.slug);

          return (
            <Link
              key={lesson.slug}
              href={`/courses/${course.slug}/${lesson.slug}`}
              className="group flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-emerald-400 hover:shadow-md sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-emerald-500/60"
            >
              <div className="flex items-start gap-4">
                <div className="mt-0.5 shrink-0">
                  {done ? (
                    <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-zinc-300 text-xs font-bold text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
                      {lesson.order}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-base font-bold text-zinc-900 group-hover:text-emerald-600 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                    {lesson.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {lesson.summary}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                    <Clock className="h-3.5 w-3.5" />
                    <span>約 {lesson.durationMinutes} 分鐘</span>
                    {done ? (
                      <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                        已完成
                      </span>
                    ) : null}
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <span>{done ? "再次複習" : "進入單元"}</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
