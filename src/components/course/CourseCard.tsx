"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock } from "lucide-react";
import type { Course } from "@/lib/courses";
import { useProgress } from "./ProgressProvider";

export function CourseCard({ course }: { course: Course }) {
  const { isCompleted } = useProgress();

  const completedCount = course.lessons.filter((l) =>
    isCompleted(course.slug, l.slug)
  ).length;
  const totalCount = course.lessons.length;
  const pct =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const firstUnfinished =
    course.lessons.find((l) => !isCompleted(course.slug, l.slug)) ??
    course.lessons[0];

  const accentBadge =
    course.accentColor === "indigo"
      ? "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/60"
      : "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60";

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/75">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${accentBadge}`}
          >
            {course.level}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
            <Clock className="h-3.5 w-3.5" />
            約 {course.estimatedHours} 小時 · {totalCount} 堂課
          </span>
        </div>

        <Link href={`/courses/${course.slug}`}>
          <h3 className="text-lg font-bold tracking-tight text-zinc-900 hover:text-emerald-600 dark:text-zinc-100 dark:hover:text-emerald-400">
            {course.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {course.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <div className="mb-3">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              學習進度 {completedCount}/{totalCount}
            </span>
            <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">
              {pct}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {firstUnfinished ? (
            <Link
              href={`/courses/${course.slug}/${firstUnfinished.slug}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              <span>
                {completedCount > 0 && completedCount < totalCount
                  ? "繼續學習"
                  : completedCount === totalCount
                    ? "複習課程"
                    : "開始上課"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <BookOpen className="h-4 w-4" />
            <span>大綱</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
